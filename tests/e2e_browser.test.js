const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawn } = require('child_process');

const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const ROOT = path.join(__dirname, '..');

function createStaticServer() {
  const mime = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json',
    '.png': 'image/png',
    '.mp3': 'audio/mpeg',
    '.svg': 'image/svg+xml'
  };
  return http.createServer((req, res) => {
    let u = req.url.split('?')[0];
    if (u === '/') u = '/index.html';
    const fp = path.join(ROOT, decodeURIComponent(u));
    if (fs.existsSync(fp) && fs.statSync(fp).isFile()) {
      res.writeHead(200, { 'Content-Type': mime[path.extname(fp)] || 'application/octet-stream' });
      fs.createReadStream(fp).pipe(res);
    } else {
      res.writeHead(404);
      res.end('Not found');
    }
  });
}

async function runChromeAudit(targetPath) {
  if (!fs.existsSync(CHROME_PATH)) {
    throw new Error(`未找到 Chrome 可执行文件：${CHROME_PATH}`);
  }

  const server = createStaticServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const port = server.address().port;
  const debugPort = 9450 + Math.floor(Math.random() * 400);
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'kidsgo-e2e-'));

  const chrome = spawn(CHROME_PATH, [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    `--user-data-dir=${tmpDir}`,
    `--remote-debugging-port=${debugPort}`,
    '--window-size=1194,834',
    'about:blank'
  ], { stdio: 'ignore' });

  let pages = null;
  for (let i = 0; i < 30; i++) {
    await new Promise(r => setTimeout(r, 200));
    try {
      pages = await (await fetch(`http://127.0.0.1:${debugPort}/json`)).json();
      if (pages && pages.length) break;
    } catch (_) {}
  }
  if (!pages || !pages.length) {
    chrome.kill();
    server.close();
    throw new Error('Headless Chrome CDP 启动超时');
  }

  const page = pages.find(p => p.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise(r => ws.addEventListener('open', r));

  let id = 1;
  const errors = [];
  const pending = new Map();
  ws.addEventListener('message', ev => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg);
      pending.delete(msg.id);
    } else if (msg.method === 'Runtime.exceptionThrown') {
      errors.push('UNCAUGHT EXCEPTION: ' + (msg.params.exceptionDetails.text || '') + ' ' + (msg.params.exceptionDetails.exception?.description || ''));
    } else if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
      errors.push('CONSOLE ERROR: ' + msg.params.args.map(a => a.value || a.description).join(' '));
    }
  });

  const send = (method, params = {}) => new Promise(resolve => {
    const myId = id++;
    pending.set(myId, resolve);
    ws.send(JSON.stringify({ id: myId, method, params }));
  });
  const evalJS = async (expr) => {
    const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
    if (r.result && r.result.exceptionDetails) {
      throw new Error('evalJS Error: ' + JSON.stringify(r.result.exceptionDetails));
    }
    return r.result && r.result.result ? r.result.result.value : r;
  };

  try {
    await send('Runtime.enable');
    await send('Page.enable');

    const viewports = [
      { name: 'iPad Pro 11 横屏 (1194x834)', w: 1194, h: 834, tabletLock: true },
      { name: 'iPad 标准横屏 (1024x768)', w: 1024, h: 768, tabletLock: true },
      { name: 'iPad Pro 11 竖屏 (834x1194)', w: 834, h: 1194, tabletLock: true },
      { name: 'iPad 标准竖屏 (768x1024)', w: 768, h: 1024, tabletLock: true },
      { name: '手机竖屏 (375x812)', w: 375, h: 812, tabletLock: false }
    ];

    for (const vp of viewports) {
      console.log(`\n📱 正在验证视口: ${vp.name}...`);
      await send('Emulation.setDeviceMetricsOverride', { width: vp.w, height: vp.h, deviceScaleFactor: 2, mobile: !vp.tabletLock });
      await send('Page.navigate', { url: `http://127.0.0.1:${port}/${encodeURI(targetPath)}` });
      const waitMs = targetPath.endsWith('index.html') ? 900 : 2500;
      await new Promise(r => setTimeout(r, waitMs));

      const res = await evalJS(`(async () => {
        const failures = [];
        const assertClickable = (id, ctx, checkViewport = true) => {
          let el = document.getElementById(id);
          if (!el) { failures.push(ctx + ': 缺少元素 #' + id); return null; }
          if (el.tagName === 'INPUT' && el.type === 'checkbox' && el.parentElement && el.parentElement.classList.contains('switch')) {
            el = el.parentElement; // 检查可视化开关 .switch 容器的坐标与遮挡
          }
          if (!checkViewport) {
            el.scrollIntoView({ block: 'center', behavior: 'instant' });
          }
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) { failures.push(ctx + ': #' + id + ' 尺寸为 0'); return null; }
          if (checkViewport && (r.bottom > window.innerHeight + 2 || r.right > window.innerWidth + 2 || r.top < -2 || r.left < -2)) {
            failures.push(ctx + ': #' + id + ' 超出视口 (top=' + Math.round(r.top) + ', bottom=' + Math.round(r.bottom) + ', vh=' + window.innerHeight + ')');
            return null;
          }
          const cx = r.left + r.width / 2;
          const cy = r.top + r.height / 2;
          const topEl = document.elementFromPoint(cx, cy);
          if (!topEl || (topEl !== el && !el.contains(topEl))) {
            failures.push(ctx + ': #' + id + ' 被遮挡 (' + (topEl ? topEl.tagName + '#' + topEl.id : 'null') + ')');
          }
          return r;
        };

        // A. 闯关模式核心按钮测试
        ['tabAcademy', 'tabMatch', 'tabBadges', 'btnReplayTeach', 'btnShowAnswer', 'btnResetPuzzle', 'btnNextPuzzle'].forEach(id => assertClickable(id, 'Academy', false));
        document.getElementById('btnReplayTeach').click();
        await new Promise(r => setTimeout(r, 80));
        document.getElementById('btnShowAnswer').click();
        await new Promise(r => setTimeout(r, 80));
        if (document.getElementById('answerRevealBox').style.display === 'none') {
          failures.push('Academy: 点击显示答案无效');
        }
        document.getElementById('btnNextPuzzle').click();
        await new Promise(r => setTimeout(r, 80));
        if (!document.getElementById('petName').textContent.includes('2')) {
          failures.push('Academy: 点击下一关未切换到第2关 (' + document.getElementById('petName').textContent + ')');
        }

        // B. 切入对弈模式：校验默认 14K、锁屏一屏布局、棋盘大小与全部按钮可点击
        document.getElementById('tabMatch').click();
        await new Promise(r => setTimeout(r, 250));

        if (document.getElementById('selectOpponentRank').value !== '1') {
          failures.push('Match: 默认对手不是 14K (index 1)');
        }
        if ('${vp.tabletLock}' === 'true') {
          if (document.documentElement.scrollHeight > window.innerHeight + 2) {
            failures.push('Match: 平板端页面未锁死一屏 (scrollHeight=' + document.documentElement.scrollHeight + ' > innerHeight=' + window.innerHeight + ')');
          }
          if (getComputedStyle(document.getElementById('petCard')).display !== 'none') {
            failures.push('Match: 对弈期间未隐藏顶部 .pet-card');
          }
        }

        const boardRect = assertClickable('boardCanvas', 'Match', '${vp.tabletLock}' === 'true');
        if (boardRect && '${vp.tabletLock}' === 'true' && boardRect.width < 360) {
          failures.push('Match: iPad棋盘宽度过小 (' + Math.round(boardRect.width) + ')');
        }

        ['selectOpponentRank', 'btnUndo', 'btnPass', 'btnFinishAndReview', 'btnRestart', 'btnToggleMatchSettings'].forEach(id => {
          assertClickable(id, 'MatchDock', '${vp.tabletLock}' === 'true');
        });

        // C. 测试对弈落子 + 静默体验（无妙招胶囊弹入） + 悔棋
        const cv = document.getElementById('boardCanvas');
        const cr = cv.getBoundingClientRect();
        const playPt = (rx, ry) => {
          const x = cr.left + cr.width * rx;
          const y = cr.top + cr.height * ry;
          cv.dispatchEvent(new PointerEvent('pointerdown', { clientX: x, clientY: y, bubbles: true }));
          window.dispatchEvent(new PointerEvent('pointerup', { clientX: x, clientY: y, bubbles: true }));
        };
        playPt(0.3, 0.3);
        await new Promise(r => setTimeout(r, 850));
        playPt(0.7, 0.3);
        await new Promise(r => setTimeout(r, 850));

        // 测试悔棋
        document.getElementById('btnUndo').click();
        await new Promise(r => setTimeout(r, 150));
        // 再下一手（故意下在 1-1 角部边线以稳定触发时光机魔法藏宝点）
        playPt(0.08, 0.08);
        await new Promise(r => setTimeout(r, 850));

        // D. 打开居中浮层【⚙️ 对局设置】弹窗并逐项验证可点与状态同步
        document.getElementById('btnToggleMatchSettings').click();
        await new Promise(r => setTimeout(r, 200));
        if (!document.getElementById('matchSettingsModal').classList.contains('show')) {
          failures.push('SettingsModal: 点击设置按钮未弹出居中设置框');
        }
        ['btnModeTerritory', 'btnModeCapture', 'selectBoardSize', 'matchToggleLiberties', 'matchToggleRadar', 'btnTelescope', 'btnCloseMatchSettings'].forEach(id => {
          assertClickable(id, 'SettingsModal', true);
        });
        document.getElementById('matchToggleLiberties').click();
        await new Promise(r => setTimeout(r, 60));
        if (!document.getElementById('toggleLiberties').checked) {
          failures.push('SettingsModal: matchToggleLiberties 未双向同步到 toggleLiberties');
        }
        document.getElementById('btnCloseMatchSettings').click();
        await new Promise(r => setTimeout(r, 150));

        // E. 点击【📋 结算复盘】-> 打开全盘复盘报告并验证交互
        document.getElementById('btnFinishAndReview').click();
        await new Promise(r => setTimeout(r, 250));
        if (!document.getElementById('victoryModal').classList.contains('show')) {
          failures.push('FinishReview: 点击结算复盘未弹出终局弹窗');
        }
        const secBtn = document.getElementById('btnModalSecondary');
        if (!secBtn || secBtn.style.display === 'none') {
          failures.push('FinishReview: 终局弹窗未显示查看全盘复盘按钮');
        }
        secBtn.click();
        await new Promise(r => setTimeout(r, 300));

        if (!document.body.classList.contains('review-mode-active')) {
          failures.push('Review: 未激活 review-mode-active');
        }
        if (getComputedStyle(document.getElementById('petCard')).display === 'none') {
          failures.push('Review: 复盘模式下顶部讲解卡片未恢复显示');
        }
        if (!document.getElementById('reviewStoryCard') || !document.getElementById('reviewStoryCard').innerHTML.trim()) {
          failures.push('Review: 缺少绘本故事卡片 #reviewStoryCard');
        }
        if (document.getElementById('reviewDetailDrawer').style.display !== 'none') {
          failures.push('Review: 家长自由翻看抽屉默认应折叠');
        }
        ['btnReviewStoryPrimary', 'btnReviewSpeakAgain', 'btnToggleReviewDetail', 'btnExitReview'].forEach(id => {
          assertClickable(id, 'ReviewStoryPanel', false);
        });
        // 验证「🔊 再听一遍」按钮可正常触发无异常
        document.getElementById('btnReviewSpeakAgain').click();
        await new Promise(r => setTimeout(r, 60));

        // 顺着主按钮进入时光机魔法站，并真实测试：棋盘点击试探 + 熊猫示范落子 + 抵达领贴纸页
        document.getElementById('btnReviewStoryPrimary').click();
        await new Promise(r => setTimeout(r, 90));
        const storyCard = document.getElementById('reviewStoryCard');
        if (storyCard.classList.contains('stage-magic')) {
          // 实测点击棋盘空位试错，验证 testMove().valid 生效（不会误报“不能落子”）
          playPt(0.5, 0.5);
          await new Promise(r => setTimeout(r, 90));
          const speechAfterTry = document.getElementById('petSpeech').textContent || '';
          if (speechAfterTry.includes('不能落子')) {
            failures.push('ReviewMagic: 点击合法空位被误判为不能落子 (' + speechAfterTry + ')');
          }
          // 点击“让熊猫直接变给我看”，验证进入 solved 状态
          document.getElementById('btnReviewStoryPrimary').click();
          await new Promise(r => setTimeout(r, 90));
          if (!storyCard.classList.contains('solved')) {
            failures.push('ReviewMagic: 点击让熊猫变给我看未进入 solved 状态');
          }
        }
        for (let s = 0; s < 3; s++) {
          const dots = document.querySelectorAll('#reviewStoryDots .review-story-dot');
          if (dots.length > 0 && dots[dots.length - 1].classList.contains('active')) break;
          document.getElementById('btnReviewStoryPrimary').click();
          await new Promise(r => setTimeout(r, 90));
        }
        if (!storyCard.classList.contains('stage-reward')) {
          failures.push('ReviewStory: 未能顺利抵达终点领贴纸页');
        }
        // 展开家长自由翻看抽屉并校验原有深度清单与逐步按钮可用
        document.getElementById('btnToggleReviewDetail').click();
        await new Promise(r => setTimeout(r, 80));
        if (!document.getElementById('reviewSummaryCard').innerHTML.includes('全盘复盘总结')) {
          failures.push('Review: 缺少全盘复盘总结卡片');
        }
        ['btnTabMistakes', 'btnTabHighlights', 'btnTabTurning', 'btnReviewPrev', 'btnReviewNext', 'btnExitReview'].forEach(id => {
          assertClickable(id, 'ReviewPanel', false);
        });
        document.getElementById('btnTabHighlights').click();
        await new Promise(r => setTimeout(r, 80));
        document.getElementById('btnReviewPrev').click();
        await new Promise(r => setTimeout(r, 80));
        document.getElementById('btnExitReview').click();
        await new Promise(r => setTimeout(r, 200));
        if (document.body.classList.contains('review-mode-active')) {
          failures.push('Review: 点击结束复盘未退出复盘模式');
        }

        // F. 切换勋章馆视图：验证围地竞技场专属勋章(5维20枚)、复盘探险子筛选、点击3D旋转粒子特效与3D荣誉鉴赏台
        document.getElementById('tabBadges').click();
        await new Promise(r => setTimeout(r, 150));
        if (!document.getElementById('viewBadges').classList.contains('active')) {
          failures.push('Badges: 点击荣誉勋章标签未切换');
        }
        ['btnBadgeCatAll', 'btnBadgeCatArena', 'btnGoTerritoryArena'].forEach(id => {
          assertClickable(id, 'BadgesCategory', false);
        });
        document.getElementById('btnBadgeCatArena').click();
        await new Promise(r => setTimeout(r, 80));
        const arenaCards = document.querySelectorAll('#territoryArenaBadgesGrid .arena-badge-card');
        if (arenaCards.length !== 20) {
          failures.push('Badges: 围地竞技场勋章预期 20 枚，实际 ' + arenaCards.length + ' 枚');
        }
        document.getElementById('btnArenaDimReview').click();
        await new Promise(r => setTimeout(r, 80));
        const reviewCards = document.querySelectorAll('#territoryArenaBadgesGrid .arena-badge-card');
        if (reviewCards.length !== 4) {
          failures.push('Badges: 复盘探险维度筛选预期 4 枚，实际 ' + reviewCards.length + ' 枚');
        }
        document.getElementById('btnArenaDimThink').click();
        await new Promise(r => setTimeout(r, 80));
        const thinkCards = document.querySelectorAll('#territoryArenaBadgesGrid .arena-badge-card');
        if (thinkCards.length !== 4) {
          failures.push('Badges: 思考维度筛选预期 4 枚，实际 ' + thinkCards.length + ' 枚');
        }
        document.getElementById('btnArenaDimAll').click();
        await new Promise(r => setTimeout(r, 80));

        const firstCard = document.querySelector('#territoryArenaBadgesGrid .arena-badge-card');
        if (!firstCard) {
          failures.push('Badges: 未找到围地勋章卡片');
        } else {
          // 1) 未解锁点击触发轻晃
          firstCard.click();
          await new Promise(r => setTimeout(r, 50));
          const st1 = firstCard.querySelector('.badge-medallion-stage');
          if (!st1 || !st1.classList.contains('is-locked-shake')) {
            failures.push('Badges: 未解锁勋章点击未触发 is-locked-shake');
          }

          // 2) 打开 3D 荣誉鉴赏台，真实触发 app.js 原生 triggerBadgeSpin + 粒子爆裂 + 冲击波 + 连击超级旋转
          const inspectBtn = firstCard.querySelector('.badge-inspect-btn');
          if (!inspectBtn) {
            failures.push('Badges: 勋章卡片缺少 🔍 鉴赏按钮');
          } else {
            inspectBtn.click();
            await new Promise(r => setTimeout(r, 180));
            if (!document.getElementById('badgeInspectModal').classList.contains('show')) {
              failures.push('Badges: 点击 🔍 未打开 3D 荣誉鉴赏台');
            }
            assertClickable('btnInspectSpin', 'InspectModal', true);
            assertClickable('btnCloseInspectModal', 'InspectModal', true);
            document.getElementById('btnInspectSpin').click();
            await new Promise(r => setTimeout(r, 80));
            document.getElementById('btnInspectSpin').click();
            await new Promise(r => setTimeout(r, 80));
            document.getElementById('btnInspectSpin').click();
            await new Promise(r => setTimeout(r, 100));
            const inspectStage = document.getElementById('inspectMedallionStage');
            const sparks = inspectStage ? inspectStage.querySelectorAll('.badge-spark-particle').length : 0;
            const rings = inspectStage ? inspectStage.querySelectorAll('.badge-shockwave-ring').length : 0;
            const rays = inspectStage ? inspectStage.querySelectorAll('.badge-burst-rays').length : 0;
            const toasts = inspectStage ? inspectStage.querySelectorAll('.badge-combo-toast').length : 0;
            const fxCanvas = document.getElementById('badgeFxCanvas');
            if (!fxCanvas || getComputedStyle(fxCanvas).pointerEvents !== 'none') {
              failures.push('InspectModal: 缺少 #badgeFxCanvas 或 pointer-events 不为 none');
            }
            if (!inspectStage || (!inspectStage.classList.contains('is-spinning') && !inspectStage.classList.contains('is-super-spinning') && !inspectStage.classList.contains('is-max-spinning'))) {
              failures.push('InspectModal: 连续点击再转一圈未触发 3D 旋转');
            }
            if (sparks < 12 || rings < 3 || rays < 1 || toasts < 1) {
              failures.push('InspectModal: 超炫特效元素缺失 (sparks=' + sparks + ', rings=' + rings + ', rays=' + rays + ', toasts=' + toasts + ')');
            }
            document.getElementById('btnCloseInspectModal').click();
            await new Promise(r => setTimeout(r, 100));
            if (document.getElementById('badgeInspectModal').classList.contains('show')) {
              failures.push('InspectModal: 点击关闭未关闭 3D 荣誉鉴赏台');
            }
          }
        }

        return {
          failures,
          boardSizePx: boardRect ? Math.round(boardRect.width) : 0
        };
      })()`);

      if (res.failures && res.failures.length > 0) {
        throw new Error(`视口 [${vp.name}] E2E 检查失败：\n  - ${res.failures.join('\n  - ')}`);
      }
      console.log(`  ✅ ${vp.name} 全部按钮可点、布局无裁切、完整交互流通过！(棋盘 ${res.boardSizePx}px)`);
    }

    if (errors.length > 0) {
      throw new Error(`浏览器控制台出现报错：\n${errors.join('\n')}`);
    }
    console.log('\n🎉 Headless Chrome 全视口真机级 E2E 回归测试全部通过，0 报错！');
  } finally {
    ws.close();
    chrome.kill('SIGKILL');
    if (typeof server.closeAllConnections === 'function') server.closeAllConnections();
    server.close();
    try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch (_) {}
  }
}

(async () => {
  const target = process.argv[2] || 'index.html';
  console.log('====================================================');
  console.log(`🌐 启动真实 Chrome Headless E2E 全流程测试 (${target})`);
  console.log('====================================================');
  await runChromeAudit(target);
  process.exit(0);
})().catch(err => {
  console.error('❌ E2E 测试失败:', err);
  process.exit(1);
});
