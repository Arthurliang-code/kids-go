// sw.js - Service Worker 离线缓存引擎（v20.0 熊猫时光机绘本式复盘 + 5维20枚3D围地勋章）

const CACHE_NAME = 'kids-go-v20-0-story-review';

const STATIC_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/style.css',
  './js/audio.js',
  './js/voice.js',
  './js/go-engine.js',
  './js/puzzles.js',
  './js/ai.js',
  './js/app.js',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png'
];

// 核心微软 Edge Neural 神经网络语音包预缓存
const VOICE_PACKS = [
  { name: 'xiaoxiao', ext: 'mp3' },
  { name: 'xiaoyi', ext: 'mp3' },
  { name: 'yunxia', ext: 'mp3' },
  { name: 'yunxi', ext: 'mp3' }
];

const BASE_AUDIO_CLIPS = [
  'hint_coach',
  'step_continue',
  'review_best',
  'review_mistake',
  'review_turning',
  'telescope_use',
  'judge_wrong',
  'review_no_mistake',
  'err_choice_badge',
  'err_occupied',
  'err_suicide',
  'err_false_eye',
  'err_not_eye',
  'err_goal',
  'err_liberty',
  'match_capture',
  'match_atari',
  'match_ai_atari',
  'match_win',
  'match_promote',
  'match_lose'
];

// 包含全量关卡语音 p1_intro ~ p40_win, p60_win, p60_wrong
const PUZZLE_AUDIO_CLIPS = [];
for (let id = 1; id <= 60; id++) {
  ['intro', 'win', 't1', 't2', 'ans', 'wrong'].forEach(type => {
    PUZZLE_AUDIO_CLIPS.push(`p${id}_${type}`);
  });
}

VOICE_PACKS.forEach(pack => {
  [...BASE_AUDIO_CLIPS, ...PUZZLE_AUDIO_CLIPS].forEach(clip => {
    STATIC_ASSETS.push(`./assets/audio/${pack.name}/${clip}.${pack.ext}`);
  });
});

// 安装阶段：极速缓存 12 个核心静态代码后立即 skipWaiting，避免 1500+ 语音预缓存阻塞新版本激活
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      const coreAssets = STATIC_ASSETS.slice(0, 12);
      await Promise.allSettled(
        coreAssets.map(url =>
          fetch(url, { cache: 'no-cache' }).then(resp => {
            if (resp && resp.status === 200) return cache.put(url, resp);
          })
        )
      );
      // 异步后台渐进预缓存音频包，不阻塞新版即时接管
      Promise.allSettled(
        STATIC_ASSETS.slice(12).map(url =>
          cache.match(url, { ignoreSearch: true }).then(hit => hit || cache.add(url).catch(() => {}))
        )
      );
    }).then(() => self.skipWaiting())
  );
});

// 激活阶段：彻底清理旧版缓存并立即接管所有页面
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

// 拦截请求：代码文件优先从网络获取最新鲜版本（bypass HTTP cache），音频/图标采用 Cache-First
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);

  if (url.pathname.startsWith('/api/tts')) {
    return;
  }

  const isAudioOrImage = url.pathname.endsWith('.mp3') || url.pathname.endsWith('.png');

  if (isAudioOrImage) {
    e.respondWith(
      caches.match(e.request, { ignoreSearch: true }).then((cachedResponse) => {
        if (cachedResponse) {
          return cachedResponse;
        }
        return fetch(e.request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(e.request, responseToCache));
          }
          return networkResponse;
        });
      })
    );
  } else {
    e.respondWith(
      fetch(e.request, { cache: 'no-cache' })
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(e.request, responseToCache));
          }
          return networkResponse;
        })
        .catch(() => caches.match(e.request, { ignoreSearch: true }) || caches.match('./index.html'))
    );
  }
});
