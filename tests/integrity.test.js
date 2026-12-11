const { GoEngine, BLACK, WHITE } = require('../js/go-engine.js');
const { PUZZLE_LEVELS } = require('../js/puzzles.js');
const { GoAI, RANKS } = require('../js/ai.js');

console.log('====================================================');
console.log('🚀 执行 AGENTS.md 规范：全量自动化闭环测试');
console.log('====================================================');

// 1. 题库完整性测试 (60关)
console.log('\n[TEST 1] 题库数据结构与规则引擎闭环验证 (60关)...');
if (PUZZLE_LEVELS.length !== 60) {
  throw new Error(`预期 60 关，实际得到 ${PUZZLE_LEVELS.length} 关！`);
}

const engine = new GoEngine(9);

PUZZLE_LEVELS.forEach((p, idx) => {
  const levelNum = idx + 1;
  if (p.id !== levelNum) {
    throw new Error(`关卡 ID 序号不连续：索引 ${idx} 处 id 为 ${p.id}，应为 ${levelNum}`);
  }
  if (!p.title || !p.badge || !p.category || !p.tip || !p.explain) {
    throw new Error(`第 ${p.id} 关缺少基础字段！`);
  }
  if (![5, 7, 9].includes(p.boardSize)) {
    throw new Error(`第 ${p.id} 关棋盘尺寸非法：${p.boardSize}`);
  }
  if (!p.initialBoard || p.initialBoard.length !== p.boardSize) {
    throw new Error(`第 ${p.id} 关棋盘高度不等于 boardSize: ${p.boardSize}`);
  }
  for (let r = 0; r < p.boardSize; r++) {
    if (p.initialBoard[r].length !== p.boardSize) {
      throw new Error(`第 ${p.id} 关第 ${r} 行宽度不匹配！`);
    }
  }

  // 教学步骤检查
  if (!p.teachingSteps || p.teachingSteps.length < 2) {
    throw new Error(`第 ${p.id} 关教学步骤不足 2 步！`);
  }
  p.teachingSteps.forEach((st, sIdx) => {
    if (!st.title || !st.text) {
      throw new Error(`第 ${p.id} 关图解步骤 ${sIdx} 缺少 title 或 text`);
    }
    if (st.board && st.board.length !== p.boardSize) {
      throw new Error(`第 ${p.id} 关图解步骤 ${sIdx} board 尺寸不符！`);
    }
    if (st.markers) {
      st.markers.forEach(m => {
        if (m.x < 0 || m.x >= p.boardSize || m.y < 0 || m.y >= p.boardSize) {
          throw new Error(`第 ${p.id} 关图解步骤 ${sIdx} marker 坐标越界: (${m.x}, ${m.y})`);
        }
      });
    }
  });

  // 正解落子验证
  engine.loadBoard(p.initialBoard, p.playerColor || BLACK);
  if (p.type === 'play_move' || p.type === 'choice_comparison' || p.type === 'multi_step') {
    if (!p.validMoves || p.validMoves.length === 0) {
      throw new Error(`第 ${p.id} 关为 ${p.type} 但缺少 validMoves！`);
    }
    p.validMoves.forEach(vm => {
      if (p.initialBoard[vm.y][vm.x] !== 0) {
        throw new Error(`第 ${p.id} 关正解坐标 (${vm.x}, ${vm.y}) 在 initialBoard 上非空！`);
      }
      const testRes = engine.testMove(vm.x, vm.y, p.playerColor || BLACK);
      if (!testRes.valid) {
        throw new Error(`第 ${p.id} 关正解落子 (${vm.x}, ${vm.y}) 不符合围棋规则：${testRes.reason}`);
      }
    });

    if (p.type === 'multi_step') {
      if (!Array.isArray(p.steps) || p.steps.length < 2) {
        throw new Error(`第 ${p.id} 关为 multi_step 连环题，但 steps 不足 2 步！`);
      }
      const seqEng = new GoEngine(p.boardSize);
      seqEng.loadBoard(p.initialBoard, p.playerColor || BLACK);
      p.steps.forEach((st, stIdx) => {
        const mv = st.validMoves && st.validMoves[0];
        if (!mv) throw new Error(`第 ${p.id} 关第 ${stIdx + 1} 步缺少 validMoves`);
        const r1 = seqEng.play(mv.x, mv.y, p.playerColor || BLACK);
        if (!r1.success) {
          throw new Error(`第 ${p.id} 关第 ${stIdx + 1} 步落子 (${mv.x},${mv.y}) 非法: ${r1.reason}`);
        }
        if (st.aiReply) {
          const r2 = seqEng.play(st.aiReply.x, st.aiReply.y, st.aiReply.color || WHITE);
          if (!r2.success) {
            throw new Error(`第 ${p.id} 关第 ${stIdx + 1} 步 AI 应手 (${st.aiReply.x},${st.aiReply.y}) 非法: ${r2.reason}`);
          }
        }
      });
    }

    if (p.type === 'choice_comparison') {
      if (!p.choices || p.choices.length < 2) {
        throw new Error(`第 ${p.id} 关为二选一宏观抉择题，但 choices 选项不足 2 项！`);
      }
      const best = p.choices.find(c => c.isBest);
      if (!best) {
        throw new Error(`第 ${p.id} 关 choices 未设置 isBest 推荐选项！`);
      }
      if (best.x !== p.validMoves[0].x || best.y !== p.validMoves[0].y) {
        throw new Error(`第 ${p.id} 关 best choice 坐标与 validMoves[0] 不匹配！`);
      }
    }
  } else if (p.type === 'situation_judge') {
    if (!Array.isArray(p.judgeOptions) || p.judgeOptions.length < 2) {
      throw new Error(`第 ${p.id} 关为 situation_judge 但缺少 judgeOptions！`);
    }
    if (!p.judgeOptions.some(o => o.isCorrect)) {
      throw new Error(`第 ${p.id} 关 judgeOptions 未设置 isCorrect！`);
    }
  } else if (p.type === 'identify_liberties' || p.type === 'identify_false_eye' || p.type === 'identify_suicide') {
    if (!p.targetPoints || p.targetPoints.length === 0) {
      throw new Error(`第 ${p.id} 关为点击识别题，但缺少 targetPoints！`);
    }
    p.targetPoints.forEach(pt => {
      if (pt.x < 0 || pt.x >= p.boardSize || pt.y < 0 || pt.y >= p.boardSize) {
        throw new Error(`第 ${p.id} 关 targetPoint 越界：(${pt.x}, ${pt.y})`);
      }
    });
  }
});

console.log('✅ 60 关全部通过尺寸、字段、图解、抉择项、局势判断与规则引擎合法性校验！');

// 2. AI 战术引擎与对弈模拟验证
console.log('\n[TEST 2] AI 战术引擎与对弈模拟验证...');
const ai = new GoAI();
RANKS.forEach((rk, rIdx) => {
  ai.setRankIndex(rIdx);
  const testEngine = new GoEngine(9);
  let moves = 0;
  let currentColor = BLACK;
  while (moves < 30) {
    const bestMove = ai.getBestMove(testEngine, currentColor, true);
    if (!bestMove) break;
    const res = testEngine.play(bestMove.x, bestMove.y, currentColor);
    if (!res.success) {
      throw new Error(`AI 在段位 ${rk.name} 走出非法落子：(${bestMove.x}, ${bestMove.y})`);
    }
    currentColor = currentColor === BLACK ? WHITE : BLACK;
    moves++;
  }
  console.log(`  - 段位 [${rk.name}] 模拟走子 ${moves} 手成功，无死循环或非法走子`);
});

console.log('✅ AI 对弈引擎全部段位模拟测试通过！');

console.log('\n[TEST 2c] v1.8.0 庄园争夺战 AI (14K 对标99围棋14级) 与全盘复盘报告测试...');
const freshAI = new GoAI();
if (freshAI.currentRankIndex !== 1) {
  throw new Error(`预期默认对手索引为 1 (14K 机智小狐)，实际为 ${freshAI.currentRankIndex}`);
}

// 验证 14K vs 18K 9路庄园争夺战 6 局模拟：无非法走子、单步耗时可控、14K 不自填己方实空且总体压制 18K
let wins14k = 0;
let maxStepMs = 0;
for (let g = 0; g < 6; g++) {
  const mEng = new GoEngine(9);
  const simLog = [];
  for (let ply = 0; ply < 40; ply++) {
    const color = ply % 2 === 0 ? BLACK : WHITE;
    // 偶数局 14K 执黑、奇数局 14K 执白，消除先后手偏差
    const is14KTurn = (g % 2 === 0) ? (color === BLACK) : (color === WHITE);
    freshAI.setRankIndex(is14KTurn ? 1 : 0);

    const prevBoard = mEng.board.map(r => [...r]);
    const prevEst = mEng.estimateTerritory();
    const t0 = Date.now();
    const mv = freshAI.getBestMove(mEng, color, false);
    const dt = Date.now() - t0;
    if (dt > maxStepMs) maxStepMs = dt;

    if (!mv) {
      mEng.pass();
      simLog.push({
        moveNum: simLog.length + 1,
        color,
        isPass: true,
        territoryDiff: mEng.estimateTerritory().blackScore - mEng.estimateTerritory().whiteScore,
        boardBefore: prevBoard,
        boardAfter: mEng.board.map(r => [...r]),
        capturedAfter: { ...mEng.capturedStones }
      });
      continue;
    }

    // 确认 14K 不在己方确定实空内无谓自填（非提子、非1气救棋、非被包围直三做活）
    if (is14KTurn && mv.captures === 0 && prevEst.territoryMap[mv.y][mv.x] === color) {
      const hasDangerNeighbor = mEng.getNeighbors(mv.x, mv.y).some(nb => {
        if (mEng.board[nb.y][nb.x] !== color) return false;
        const grp = mEng.getGroup(nb.x, nb.y);
        return grp && grp.libertyCount <= 1;
      });
      const eyeVital = freshAI.detectEyeVitalPoint(mEng, mv.x, mv.y, color);
      const isSurroundedEyeLiving = Boolean(
        eyeVital && eyeVital.type === 'make_two_eyes' &&
        mEng.getNeighbors(mv.x, mv.y).some(nb => {
          if (mEng.board[nb.y][nb.x] !== color) return false;
          const grp = mEng.getGroup(nb.x, nb.y);
          return grp && grp.libertyCount <= 3;
        })
      );
      if (!hasDangerNeighbor && !isSurroundedEyeLiving) {
        throw new Error(`14K 庄园AI 在己方确定实空 (${mv.x},${mv.y}) 无意义自填！`);
      }
    }

    const r = mEng.play(mv.x, mv.y, color);
    if (!r.success) {
      throw new Error(`庄园AI走出非法着法 (${mv.x},${mv.y}): ${r.reason}`);
    }
    const afterEst = mEng.estimateTerritory();
    simLog.push({
      moveNum: simLog.length + 1,
      color,
      x: mv.x,
      y: mv.y,
      captures: r.captures.length,
      territoryDiff: afterEst.blackScore - afterEst.whiteScore,
      boardBefore: prevBoard,
      boardAfter: mEng.board.map(r => [...r]),
      capturedAfter: { ...mEng.capturedStones }
    });
  }

  const endEst = mEng.estimateTerritory();
  const won14K = (g % 2 === 0) ? (endEst.blackScore > endEst.whiteScore) : (endEst.whiteScore > endEst.blackScore);
  if (won14K) wins14k++;

  if (g === 0) {
    const rev = freshAI.analyzeMatchReview(simLog, false);
    if (!rev || !Array.isArray(rev.highlights) || !Array.isArray(rev.mistakes) || !Array.isArray(rev.territoryTrend) || !rev.summary) {
      throw new Error('analyzeMatchReview 返回结构不完整！');
    }
    if (!Array.isArray(rev.summary.coachingTips) || rev.summary.coachingTips.length === 0) {
      throw new Error('analyzeMatchReview 缺少 coachingTips 指导建议！');
    }
    rev.mistakes.forEach(ms => {
      if (typeof ms.betterX !== 'number' || typeof ms.betterY !== 'number' || !ms.explanation) {
        throw new Error('复盘失误条目缺少 betterX/betterY 或 explanation！');
      }
    });
    if (!rev.summary || !Array.isArray(rev.summary.stickers) || rev.summary.stickers.length === 0 || !rev.summary.kidCheer) {
      throw new Error('复盘报告缺少儿童趣味贴纸 stickers 或 kidCheer！');
    }
    if (rev.mistakes.length > 0 && (!rev.mistakes[0].kidQuestion || !Array.isArray(rev.mistakes[0].acceptedMoves))) {
      throw new Error('复盘魔法藏宝点缺少 kidQuestion 或 acceptedMoves！');
    }
    console.log(`  - 全盘复盘引擎测试通过：生成 ${rev.highlights.length} 妙招 / ${rev.mistakes.length} 魔法点 / ${rev.turningPoints.length} 转折 / ${rev.summary.stickers.length} 贴纸`);
  }
}

if (wins14k < 4) {
  throw new Error(`14K 庄园争夺战对阵 18K 胜场不足 (${wins14k}/6)，未达到压制要求！`);
}
console.log(`✅ 14K vs 18K 庄园争夺战模拟 ${wins14k}/6 胜出，最慢单步耗时 ${maxStepMs}ms！`);

console.log('\n[TEST 2b] GoAI 战术引擎手筋识别器准确率检定 (AGENTS.md 规范 3)...');
const tesujiTests = [
  { name: '双打吃', levelId: 11, check: (eng, x, y, c) => !!ai.detectDoubleAtari(eng, x, y, c) },
  { name: '门吃', levelId: 7, check: (eng, x, y, c) => {
    const gh = ai.detectGateOrHugCapture(eng, x, y, c);
    return gh && gh.name === '门吃';
  }},
  { name: '抱吃', levelId: 8, check: (eng, x, y, c) => {
    const gh = ai.detectGateOrHugCapture(eng, x, y, c);
    return gh && gh.name === '抱吃';
  }},
  { name: '扭羊头征子', levelId: 10, check: (eng, x, y, c) => !!ai.detectLadderAttack(eng, x, y, c) },
  { name: '飞枷', levelId: 12, check: (eng, x, y, c) => !!ai.detectNetCapture(eng, x, y, c) },
  { name: '倒扑', levelId: 13, check: (eng, x, y, c) => !!ai.detectSnapback(eng, x, y, c) },
  { name: '挖与夹', levelId: 15, check: (eng, x, y, c) => !!ai.detectWedgeAndCut(eng, x, y, c) },
  { name: '两眼做活', levelId: 9, check: (eng, x, y, c) => {
    const ev = ai.detectEyeVitalPoint(eng, x, y, c);
    return ev && ev.type === 'make_two_eyes';
  }},
  { name: '点眼杀棋', levelId: 17, check: (eng, x, y, c) => {
    const ev = ai.detectEyeVitalPoint(eng, x, y, c);
    return ev && ev.type === 'destroy_eye';
  }},
  { name: '金鸡独立', levelId: 20, check: (eng, x, y, c) => !!ai.detectGoldenRooster(eng, x, y, c) },
  { name: '实战学以致用识别 (analyzePlayerMove)', levelId: 20, check: (eng, x, y, c) => {
    const afterEng = new GoEngine(eng.size);
    afterEng.loadBoard(eng.board, c);
    const res = afterEng.play(x, y, c);
    const mv = ai.analyzePlayerMove(eng, afterEng, x, y, c, res.captures);
    return mv && mv.name === '金鸡独立';
  }}
];

let passCount = 0;
tesujiTests.forEach(tc => {
  const p = PUZZLE_LEVELS.find(lvl => lvl.id === tc.levelId);
  if (!p || !p.validMoves || !p.validMoves[0]) {
    throw new Error(`手筋测试关卡 ${tc.levelId} 未找到有效正解坐标`);
  }
  const eng = new GoEngine(p.boardSize);
  eng.loadBoard(p.initialBoard, p.playerColor);
  const vm = p.validMoves[0];
  const passed = tc.check(eng, vm.x, vm.y, p.playerColor);
  if (!passed) {
    throw new Error(`手筋探测器 [${tc.name}] 识别未命中！`);
  }
  passCount++;
});
console.log(`✅ ${passCount}/${tesujiTests.length} 项核心手筋探测器识别准确率 100% 通过！`);

// 3. 语音 TTS 资产与离线映射闭环验证
console.log('\n[TEST 3] 语音 TTS 资产与离线映射校验 (AGENTS.md 规范 4)...');
const fs = require('fs');
const path = require('path');

const voices = ['xiaoxiao', 'xiaoyi', 'yunxia', 'yunxi'];
const clipTypes = ['intro', 't1', 't2', 'ans', 'win', 'wrong'];
const universalTypes = [
  'hint_coach', 'step_continue', 'review_best', 'review_mistake', 'review_no_mistake',
  'review_turning', 'telescope_use', 'judge_wrong',
  'err_choice_badge', 'err_occupied', 'err_suicide', 
  'err_false_eye', 'err_not_eye', 'err_goal', 'err_liberty',
  'match_ai_atari', 'match_atari', 'match_capture', 'match_win', 'match_lose', 'match_promote'
];
let missingClips = 0;

for (let id = 1; id <= 60; id++) {
  clipTypes.forEach(type => {
    const filename = `p${id}_${type}.mp3`;
    voices.forEach(v => {
      const pth = path.join(__dirname, '..', 'assets', 'audio', v, filename);
      if (!fs.existsSync(pth) || fs.statSync(pth).size < 1000) {
        console.error(`❌ 缺失或损坏关卡语音资产: ${v}/${filename}`);
        missingClips++;
      }
    });
  });
}

universalTypes.forEach(type => {
  const filename = `${type}.mp3`;
  voices.forEach(v => {
    const pth = path.join(__dirname, '..', 'assets', 'audio', v, filename);
    if (!fs.existsSync(pth) || fs.statSync(pth).size < 1000) {
      console.error(`❌ 缺失或损坏交互提示音资产: ${v}/${filename}`);
      missingClips++;
    }
  });
});

if (missingClips > 0) {
  throw new Error(`共发现 ${missingClips} 个缺失的 TTS 语音文件！`);
}

// 检查 sw.js 包含 p40 语音
const swContent = fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf-8');
if (!swContent.includes('p40_win')) {
  throw new Error('sw.js 缓存清单未包含 p40_win！');
}

// 检查 voice.js 不包含未实现的 /api/tts 接口调用
const voiceContent = fs.readFileSync(path.join(__dirname, '..', 'js', 'voice.js'), 'utf-8');
if (/['"`]\/api\/tts/.test(voiceContent)) {
  throw new Error('js/voice.js 存在未实现的 /api/tts 调用！');
}

console.log('✅ 全部 60 关 4 套音色（共 1,524 个教学与交互提示语音 MP3）及离线缓存清单校验通过！');

// 4. 围地竞技场 5 维 20 枚勋章体系、绘本式时光机复盘与 3D 旋转特效静态校验
console.log('\n[TEST 4] 围地竞技场 5 维 20 枚勋章体系与绘本式复盘校验...');
const appContent = fs.readFileSync(path.join(__dirname, '..', 'js', 'app.js'), 'utf-8');
const audioContent = fs.readFileSync(path.join(__dirname, '..', 'js', 'audio.js'), 'utf-8');
const htmlContent = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf-8');
const cssContent = fs.readFileSync(path.join(__dirname, '..', 'css', 'style.css'), 'utf-8');

const expectedArenaIds = [
  'arena_play_1', 'arena_play_5', 'arena_play_15', 'arena_play_30',
  'arena_win_1', 'arena_win_5', 'arena_streak_3', 'arena_win_15',
  'arena_margin_5', 'arena_margin_12', 'arena_margin_22', 'arena_margin_sum_150',
  'arena_think_calm', 'arena_think_win', 'arena_think_15m', 'arena_think_60m',
  'arena_review_1', 'arena_review_magic_3', 'arena_review_5', 'arena_review_master'
];
expectedArenaIds.forEach(id => {
  if (!appContent.includes(`'${id}'`)) {
    throw new Error(`js/app.js 缺失围地竞技场勋章定义: ${id}`);
  }
});
['evaluateTerritoryArenaMatch', 'evaluateReviewArenaBadges', 'buildReviewStorySlides', 'renderReviewStorySlide', 'handleReviewMagicAttempt', 'triggerBadgeSpin', 'spawnBadgeParticles', 'openBadgeInspectModal', 'launchBadgeFireworks'].forEach(fnName => {
  if (!appContent.includes(fnName)) {
    throw new Error(`js/app.js 缺失围地勋章/绘本复盘核心函数: ${fnName}`);
  }
});
['playBadgeSpin', 'playBadgeLocked', 'playMagicSparkle'].forEach(fnName => {
  if (!audioContent.includes(fnName)) {
    throw new Error(`js/audio.js 缺失勋章/魔法音效函数: ${fnName}`);
  }
});
['badgeCategoryTabs', 'territoryArenaBadgesGrid', 'arenaStatsBanner', 'badgeInspectModal', 'badgeFxCanvas', 'reviewStoryCard', 'btnReviewStoryPrimary', 'btnToggleReviewDetail', 'reviewDetailDrawer', 'btnArenaDimReview'].forEach(domId => {
  if (!htmlContent.includes(`id="${domId}"`)) {
    throw new Error(`index.html 缺失勋章/绘本复盘 DOM 容器: #${domId}`);
  }
});
['badgeSpin3D', 'badgeSuperSpin3D', 'badgeMaxSpin3D', 'badgeParticleBurst', 'badgeBurstRays', 'badge-holo-prism', 'badge-face-back', 'review-story-card', 'review-sticker-pill'].forEach(cssKey => {
  if (!cssContent.includes(cssKey)) {
    throw new Error(`css/style.css 缺失 3D 旋转/绘本复盘关键样式: ${cssKey}`);
  }
});
console.log('✅ 围地竞技场 20 枚 5 维勋章、绘本式时光机复盘、3D 双面旋转与音效闭环校验通过！');
console.log('====================================================');
console.log('🎉 自动化测试通过，符合 AGENTS.md 准则！');
console.log('====================================================');
