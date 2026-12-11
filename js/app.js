// app.js - 萌宝少儿围棋 主控制器（触控交互、高分屏Canvas渲染、关卡逻辑、AI对战、音效联动）

document.addEventListener('DOMContentLoaded', () => {
  // DOM 元素引用
  const canvas = document.getElementById('boardCanvas');
  const ctx = canvas.getContext('2d');
  const boardWrapper = document.getElementById('boardWrapper');
  const touchLoupe = document.getElementById('touchLoupe');

  // 导航与视图
  const tabAcademy = document.getElementById('tabAcademy');
  const tabMatch = document.getElementById('tabMatch');
  const tabBadges = document.getElementById('tabBadges');
  const viewAcademy = document.getElementById('viewAcademy');
  const viewBadges = document.getElementById('viewBadges');
  const gameLayout = document.getElementById('gameLayout');
  const academyControls = document.getElementById('academyControls');
  const matchControls = document.getElementById('matchControls');
  const scoreBox = document.getElementById('scoreBox');
  const playerSideBlack = document.getElementById('playerSideBlack');
  const playerSideWhite = document.getElementById('playerSideWhite');
  const opponentSideName = document.getElementById('opponentSideName');
  const turnBanner = document.getElementById('turnBanner');
  const turnBannerStone = document.getElementById('turnBannerStone');
  const turnBannerText = document.getElementById('turnBannerText');
  const matchHudStrip = document.getElementById('matchHudStrip');

  // 对弈状态与控制
  const petAvatar = document.getElementById('petAvatar');
  const petName = document.getElementById('petName');
  const petRank = document.getElementById('petRank');
  const petSpeech = document.getElementById('petSpeech');
  const blackScoreEl = document.getElementById('blackScore');
  const whiteScoreEl = document.getElementById('whiteScore');
  const btnRestart = document.getElementById('btnRestart');
  const btnUndo = document.getElementById('btnUndo');
  const btnPass = document.getElementById('btnPass');
  const btnFinishAndReview = document.getElementById('btnFinishAndReview');
  const selectOpponentRank = document.getElementById('selectOpponentRank');
  const btnToggleMatchSettings = document.getElementById('btnToggleMatchSettings');
  const matchSettingsModal = document.getElementById('matchSettingsModal');
  const btnCloseMatchSettings = document.getElementById('btnCloseMatchSettings');
  const matchToggleLiberties = document.getElementById('matchToggleLiberties');
  const matchToggleRadar = document.getElementById('matchToggleRadar');
  const toggleLiberties = document.getElementById('toggleLiberties');
  const toggleRadar = document.getElementById('toggleRadar');
  const toggleSound = document.getElementById('toggleSound');
  const selectBoardSize = document.getElementById('selectBoardSize');
  const selectGameMode = document.getElementById('selectGameMode');

  // 闯关相关
  const levelChipsContainer = document.getElementById('levelChipsContainer');
  const btnStageBeginner = document.getElementById('btnStageBeginner');
  const btnStageIntermediate = document.getElementById('btnStageIntermediate');
  const btnStageAdvanced = document.getElementById('btnStageAdvanced');
  const btnStageMaster = document.getElementById('btnStageMaster');
  const btnStageCombo = document.getElementById('btnStageCombo');
  const btnStageTerritory = document.getElementById('btnStageTerritory');
  const btnStageDaily = document.getElementById('btnStageDaily');
  const btnStageWrong = document.getElementById('btnStageWrong');
  const dailyProgressBadge = document.getElementById('dailyProgressBadge');
  const wrongCountBadge = document.getElementById('wrongCountBadge');
  const situationJudgeBar = document.getElementById('situationJudgeBar');
  const manorScaleBar = document.getElementById('manorScaleBar');
  const manorLabelBlack = document.getElementById('manorLabelBlack');
  const manorLabelDiff = document.getElementById('manorLabelDiff');
  const manorLabelWhite = document.getElementById('manorLabelWhite');
  const manorScaleFillBlack = document.getElementById('manorScaleFillBlack');
  const btnModeTerritory = document.getElementById('btnModeTerritory');
  const btnModeCapture = document.getElementById('btnModeCapture');
  const captureTargetRow = document.getElementById('captureTargetRow');
  const btnTelescope = document.getElementById('btnTelescope');
  const telescopeUsesText = document.getElementById('telescopeUsesText');
  const matchWeaponsBar = document.getElementById('matchWeaponsBar');
  const reviewSummaryCard = document.getElementById('reviewSummaryCard');
  const reviewChartBox = document.getElementById('reviewChartBox');
  const btnTabMistakes = document.getElementById('btnTabMistakes');
  const btnTabHighlights = document.getElementById('btnTabHighlights');
  const btnTabTurning = document.getElementById('btnTabTurning');
  const reviewMistakeCount = document.getElementById('reviewMistakeCount');
  const reviewHighlightCount = document.getElementById('reviewHighlightCount');
  const reviewTurningCount = document.getElementById('reviewTurningCount');
  const reviewItemsList = document.getElementById('reviewItemsList');
  const reviewControls = document.getElementById('reviewControls');
  const reviewStoryDots = document.getElementById('reviewStoryDots');
  const btnReviewSpeakAgain = document.getElementById('btnReviewSpeakAgain');
  const reviewStoryCard = document.getElementById('reviewStoryCard');
  const btnReviewStoryPrimary = document.getElementById('btnReviewStoryPrimary');
  const reviewStorySubactions = document.getElementById('reviewStorySubactions');
  const btnReviewStorySecondary = document.getElementById('btnReviewStorySecondary');
  const btnReviewAutoPlay = document.getElementById('btnReviewAutoPlay');
  const btnToggleReviewDetail = document.getElementById('btnToggleReviewDetail');
  const reviewDetailArrow = document.getElementById('reviewDetailArrow');
  const reviewDetailDrawer = document.getElementById('reviewDetailDrawer');
  const btnReviewPrev = document.getElementById('btnReviewPrev');
  const btnReviewNext = document.getElementById('btnReviewNext');
  const btnExitReview = document.getElementById('btnExitReview');
  const btnModalSecondary = document.getElementById('btnModalSecondary');
  const petCard = document.getElementById('petCard');
  const academyStepPills = document.getElementById('academyStepPills');
  const btnTabPractice = document.getElementById('btnTabPractice');
  const btnTabTeach1 = document.getElementById('btnTabTeach1');
  const btnTabTeach2 = document.getElementById('btnTabTeach2');
  const btnStartPractice = document.getElementById('btnStartPractice');
  const btnReplayTeach = document.getElementById('btnReplayTeach');
  const btnTeachText = document.getElementById('btnTeachText');
  const answerRevealBox = document.getElementById('answerRevealBox');
  const answerRevealText = document.getElementById('answerRevealText');
  const btnAutoPlayAnswer = document.getElementById('btnAutoPlayAnswer');
  const btnShowAnswer = document.getElementById('btnShowAnswer');
  const btnShowAnswerText = document.getElementById('btnShowAnswerText');
  const btnNextPuzzle = document.getElementById('btnNextPuzzle');
  const btnResetPuzzle = document.getElementById('btnResetPuzzle');
  const toggleVoice = document.getElementById('toggleVoice');
  const btnSpeakInstruction = document.getElementById('btnSpeakInstruction');
  const voiceBtnText = document.getElementById('voiceBtnText');
  const selectVoicePack = document.getElementById('selectVoicePack');

  // 勋章与成就弹窗
  const badgeModal = document.getElementById('badgeModal');
  const badgeModalIcon = document.getElementById('badgeModalIcon');
  const badgeModalTitle = document.getElementById('badgeModalTitle');
  const badgeModalDesc = document.getElementById('badgeModalDesc');
  const btnBadgeModalConfirm = document.getElementById('btnBadgeModalConfirm');
  const badgeUnlockEmblemStage = document.getElementById('badgeUnlockEmblemStage');
  const unlockedBadgesCount = document.getElementById('unlockedBadgesCount');
  const unlockedArenaBadgesCount = document.getElementById('unlockedArenaBadgesCount');
  const catArenaCount = document.getElementById('catArenaCount');
  const badgeProgressBar = document.getElementById('badgeProgressBar');
  const badgeCategoryTabs = document.getElementById('badgeCategoryTabs');
  const arenaSubFilterBar = document.getElementById('arenaSubFilterBar');
  const btnGoTerritoryArena = document.getElementById('btnGoTerritoryArena');
  const badgeInspectModal = document.getElementById('badgeInspectModal');
  const inspectBadgeCategory = document.getElementById('inspectBadgeCategory');
  const inspectBadgeTier = document.getElementById('inspectBadgeTier');
  const inspectMedallionStage = document.getElementById('inspectMedallionStage');
  const inspectBadgeName = document.getElementById('inspectBadgeName');
  const inspectBadgeDesc = document.getElementById('inspectBadgeDesc');
  const inspectBadgeMeta = document.getElementById('inspectBadgeMeta');
  const btnInspectSpin = document.getElementById('btnInspectSpin');
  const btnCloseInspectModal = document.getElementById('btnCloseInspectModal');

  // 语音播报视觉联动
  VoiceNarrator.setCallbacks(
    () => {
      if (btnSpeakInstruction) btnSpeakInstruction.classList.add('speaking');
      if (petAvatar) petAvatar.classList.add('speaking');
      if (voiceBtnText) voiceBtnText.textContent = '正在朗读...';
    },
    () => {
      if (btnSpeakInstruction) btnSpeakInstruction.classList.remove('speaking');
      if (petAvatar) petAvatar.classList.remove('speaking');
      if (voiceBtnText) {
        if (currentMode === 'academy' && showPuzzleAnswer) {
          voiceBtnText.textContent = '听答案解析';
        } else if (currentMode === 'academy' && academySubMode === 'teach') {
          voiceBtnText.textContent = '听图解讲解';
        } else {
          voiceBtnText.textContent = '听师傅读题';
        }
      }
    }
  );

  // 弹窗
  const victoryModal = document.getElementById('victoryModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const btnModalAction = document.getElementById('btnModalAction');
  const btnModalArenaBadges = document.getElementById('btnModalArenaBadges');
  const btnInstallGuide = document.getElementById('btnInstallGuide');
  const installGuideModal = document.getElementById('installGuideModal');
  const installGuideSteps = document.getElementById('installGuideSteps');
  const btnCloseInstallGuide = document.getElementById('btnCloseInstallGuide');

  // 核心实例
  const engine = new GoEngine(9);
  const ai = new GoAI();

  // 运行时状态
  let currentMode = 'academy'; // 'academy' | 'match'
  let academySubMode = 'teach'; // 'teach' (课前教学演示) | 'practice' (动手闯关练习)
  let currentStage = 'beginner'; // 'beginner' | 'intermediate' | 'advanced' | 'master' | 'combo' | 'territory' | 'daily' | 'wrong'
  let currentTeachStepIndex = 0;
  let currentMultiStepIndex = 0;
  let currentPuzzleIndex = 0;
  let puzzleIdentifiedPoints = new Set(); // 答题模式下已点击的点
  let showPuzzleAnswer = false; // 是否在棋盘与讲台显示本题标准答案
  let isAnimatingFollowUp = false; // 通关后棋盘动态演示锁定
  let followUpTimers = [];
  let touchActive = false;
  let hoverGridCoord = null;
  let hintCoord = null;         // 熊猫支招专属提示坐标
  let hintTimer = null;         // 支招高亮定时器
  let showLiberties = false;    // 气数与危险预警提示默认关闭，可在侧边栏开关手动开启
  let isRadarEnabled = false;   // 地盘与势力雷达（看得见的庄园）
  let cachedInfluence = null;   // 缓存当前盘面的势力计算结果
  let isAITurn = false;
  let aiTimer = null;           // 托管 AI 延时走子定时器，避免模式切换/悔棋竞态穿透
  let isCaptureGameMode = false; // 默认开启【🥇 庄园争夺战】培养全局控盘意识
  let targetCaptures = 5;       // 吃子模式默认吃满5子获胜
  let usedTesujiInMatch = new Set(); // 对弈模式下手筋触发去重集合（降噪体验）
  let matchMoveLog = [];        // 对弈每步快照，用于局后“熊猫时光机绘本复盘”
  let isReviewMode = false;
  let reviewData = null;        // { bestMove, worstMove, turningPoint, territoryTrend }
  let reviewCursor = 0;         // 当前复盘到第几步 (0 = 开局前，N = 第N手后)
  let reviewHighlight = null;   // { type: 'best'|'mistake'|'turning'|'magic_try'|'magic_solved', x, y, betterX?, betterY?, showHintRing? }
  let reviewStorySlides = [];   // 绘本 3 步故事卡片队列
  let reviewStoryIndex = 0;     // 当前停在绘本第几页
  let reviewTryState = null;    // { active, mistake, attempts, showHintRing, solved, solvedCoord }
  let reviewSolvedMoves = new Map(); // 本局已亲手改写的魔法藏宝步号 -> { x, y }
  let reviewSessionCounted = false;  // 本局是否已计入有效复盘次数
  let reviewSessionEarnedBadges = []; // 本局复盘中新解锁的 3D 勋章列表
  let reviewAutoPlayTimer = null;    // 棋局小电影播放定时器
  let reviewLastSpeechClip = null;   // 当前故事页对应音频片段
  let reviewLastSpeechText = '';     // 当前故事页朗读文案（用于“再听一遍”）
  let telescopeHotspots = [];   // 🔭 大场望远镜标出的全盘价值热区
  let telescopeUsesLeft = 2;    // 每局大场望远镜可用次数
  let expandRingCoord = null;   // 🏰 筑城金印扩地光环坐标
  let minTerritoryDiff = 0;     // 记录对局中最大落后差值（用于判定逆风翻盘勋章）
  let activeReviewTab = 'mistakes'; // 'mistakes' | 'highlights' | 'turning'
  let currentBadgeCategory = 'all'; // 'all' | 'arena' | 'weapons' | 'crowns' | 'special' | 'skills'
  let currentArenaSubFilter = 'all'; // 'all' | 'plays' | 'wins' | 'margin' | 'think'
  let playerTurnStartAt = null;
  let pausedTurnElapsed = 0;
  let matchThinkSeconds = 0;
  let matchPlayerMoves = 0;
  const badgeSpinCombos = new Map();
  let pendingHighlightArenaBadgeId = null;
  let currentInspectBadgeMeta = null;

  // 同步 body 模式类名（用于 iPad 一屏锁死防误滑与棋盘视觉 C 位最大化）
  function syncBodyModeClasses() {
    if (document.body && document.body.classList) {
      document.body.classList.toggle('match-mode-active', currentMode === 'match');
      document.body.classList.toggle('review-mode-active', currentMode === 'match' && isReviewMode);
    }
  }

  function syncSettingsToggles() {
    if (toggleLiberties) toggleLiberties.checked = showLiberties;
    if (matchToggleLiberties) matchToggleLiberties.checked = showLiberties;
    if (toggleRadar) toggleRadar.checked = isRadarEnabled;
    if (matchToggleRadar) matchToggleRadar.checked = isRadarEnabled;
  }

  // 读取并应用记忆的对手难度（默认 index 1 = 14K 机智小狐，约 99 围棋 14 级）
  try {
    const savedRank = localStorage.getItem('kids_go_rank_idx');
    const parsedRank = savedRank !== null ? parseInt(savedRank, 10) : 1;
    if (!Number.isNaN(parsedRank) && parsedRank >= 0 && parsedRank < RANKS.length) {
      ai.setRankIndex(parsedRank);
    } else {
      ai.setRankIndex(1);
    }
  } catch (_) {
    ai.setRankIndex(1);
  }
  if (selectOpponentRank) {
    selectOpponentRank.value = String(ai.currentRankIndex);
  }

  // 更新地盘势力雷达缓存
  function updateCachedInfluence() {
    if (engine && typeof engine.calculateInfluenceMap === 'function') {
      cachedInfluence = engine.calculateInfluenceMap();
    }
  }

  // 竞态定时器与提示光圈清理工具函数
  function clearAITimer() {
    if (aiTimer) {
      clearTimeout(aiTimer);
      aiTimer = null;
    }
    isAITurn = false;
  }

  function clearHint() {
    if (hintTimer) {
      clearTimeout(hintTimer);
      hintTimer = null;
    }
    hintCoord = null;
  }

  function clearFollowUpTimers() {
    while (followUpTimers.length > 0) {
      clearTimeout(followUpTimers.pop());
    }
    isAnimatingFollowUp = false;
  }

  // 本地存储进度（passedPuzzles 仅记录真正完成判题过关的关卡 ID）
  let userProgress = {
    passedPuzzles: [],
    unlockedBadges: [],
    stars: 0,
    gamesWon: 0,
    territoryWins: 0,
    specialBadges: [],
    territoryBadges: [],
    territoryStats: {
      gamesPlayed: 0,
      wins: 0,
      currentStreak: 0,
      maxStreak: 0,
      bestWinMargin: 0,
      totalWinMargin: 0,
      totalThinkSeconds: 0,
      bestCalmAvgSec: 0,
      bestCalmWinAvgSec: 0
    },
    badgeEarnedDates: {},
    reviewUsedCount: 0,
    dailyCompletedCount: 0,
    wrongCounts: {},
    dailyChallenge: { date: '', ids: [], doneIds: [] }
  };

  try {
    const saved = localStorage.getItem('kids_go_progress');
    if (saved) {
      const parsed = JSON.parse(saved);
      userProgress = Object.assign(userProgress, parsed);
      if (!userProgress.wrongCounts || typeof userProgress.wrongCounts !== 'object') {
        userProgress.wrongCounts = {};
      }
      if (!userProgress.dailyChallenge || typeof userProgress.dailyChallenge !== 'object') {
        userProgress.dailyChallenge = { date: '', ids: [], doneIds: [] };
      }
      // 修正旧版本初始把未通关的第1关或下一关塞进 passedPuzzles 的历史遗留数据
      if (
        Array.isArray(userProgress.passedPuzzles) &&
        userProgress.stars === 0 &&
        (!userProgress.unlockedBadges || userProgress.unlockedBadges.length === 0)
      ) {
        userProgress.passedPuzzles = [];
      }
    }
  } catch (e) {
    console.warn('读取本地记录失败', e);
  }

  function ensureTerritoryStats() {
    if (!Array.isArray(userProgress.territoryBadges)) userProgress.territoryBadges = [];
    if (!userProgress.badgeEarnedDates || typeof userProgress.badgeEarnedDates !== 'object') {
      userProgress.badgeEarnedDates = {};
    }
    const defaults = {
      gamesPlayed: 0,
      wins: 0,
      currentStreak: 0,
      maxStreak: 0,
      bestWinMargin: 0,
      totalWinMargin: 0,
      totalThinkSeconds: 0,
      bestCalmAvgSec: 0,
      bestCalmWinAvgSec: 0,
      reviewsCompleted: 0,
      reviewMagicFound: 0,
      perfectReviews: 0
    };
    userProgress.territoryStats = Object.assign(defaults, userProgress.territoryStats || {});
    // 老存档兼容迁移：继承已有的 territoryWins
    if ((userProgress.territoryWins || 0) > userProgress.territoryStats.wins) {
      userProgress.territoryStats.wins = userProgress.territoryWins;
    }
    if (userProgress.territoryStats.gamesPlayed < userProgress.territoryStats.wins) {
      userProgress.territoryStats.gamesPlayed = userProgress.territoryStats.wins;
    }
  }
  ensureTerritoryStats();

  function saveProgress() {
    try {
      localStorage.setItem('kids_go_progress', JSON.stringify(userProgress));
    } catch (e) {}
  }

  function updateWrongCountBadge() {
    const wrongTotal = Object.values(userProgress.wrongCounts || {}).filter(c => c > 0).length;
    if (wrongCountBadge) wrongCountBadge.textContent = String(wrongTotal);
    if (btnStageWrong) btnStageWrong.classList.toggle('empty', wrongTotal === 0);

    const dailyIds = getDailyChallengeIds();
    const doneIds = (userProgress.dailyChallenge && Array.isArray(userProgress.dailyChallenge.doneIds))
      ? userProgress.dailyChallenge.doneIds
      : [];
    const doneCount = dailyIds.filter(id => doneIds.includes(id)).length;
    if (dailyProgressBadge) dailyProgressBadge.textContent = `${doneCount}/3`;
    if (btnStageDaily) btnStageDaily.classList.toggle('completed', doneCount >= 3);
  }

  function recordPuzzleMistake(puzzleId) {
    if (!userProgress.wrongCounts) userProgress.wrongCounts = {};
    userProgress.wrongCounts[puzzleId] = (userProgress.wrongCounts[puzzleId] || 0) + 1;
    saveProgress();
    updateWrongCountBadge();
  }

  function clearPuzzleMistake(puzzleId) {
    if (userProgress.wrongCounts && userProgress.wrongCounts[puzzleId]) {
      delete userProgress.wrongCounts[puzzleId];
      saveProgress();
      updateWrongCountBadge();
    }
  }

  function getTodayDateKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function getDailyChallengeIds() {
    const today = getTodayDateKey();
    if (userProgress.dailyChallenge && userProgress.dailyChallenge.date === today && Array.isArray(userProgress.dailyChallenge.ids) && userProgress.dailyChallenge.ids.length === 3) {
      return userProgress.dailyChallenge.ids;
    }
    // 确定性按日期抽取：1道基础/吃子(1~20) + 1道大局(31~40) + 1道连环/死活(21~30或41~50)
    const d = new Date();
    const seed = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
    const id1 = 1 + (seed % 20);
    const id2 = 31 + ((seed * 3) % 10);
    const pool3 = PUZZLE_LEVELS.length >= 60 ? 51 + ((seed * 7) % 10) : (PUZZLE_LEVELS.length >= 50 ? 41 + ((seed * 7) % 10) : 21 + ((seed * 7) % 10));
    const ids = [id1, id2, pool3];
    userProgress.dailyChallenge = { date: today, ids, doneIds: [] };
    saveProgress();
    return ids;
  }

  // 六大专题毕业皇冠定义
  const CROWN_DEFINITIONS = [
    { id: 'crown_1', name: '启蒙筑基皇冠', icon: '🌱', range: [1, 10], desc: '通关 1~10 关全部入门课程' },
    { id: 'crown_2', name: '吃子手筋皇冠', icon: '🔥', range: [11, 20], desc: '通关 11~20 关全部吃子手筋' },
    { id: 'crown_3', name: '死活神算皇冠', icon: '👑', range: [21, 30], desc: '通关 21~30 关全部高阶死活' },
    { id: 'crown_4', name: '宏观大局皇冠', icon: '🦅', range: [31, 40], desc: '通关 31~40 关全部大局抉择' },
    { id: 'crown_5', name: '连环实战皇冠', icon: '⚡', range: [41, 50], desc: '通关 41~50 关全部连环实战' },
    { id: 'crown_6', name: '控盘大宗师皇冠', icon: '🗺️', range: [51, 60], desc: '通关 51~60 关控盘大局专题' }
  ];

  // 🏰 围地竞技场专属勋章体系（5 大维度 × 4 阶递进 = 20 枚：下的盘数 / 胜利次数 / 胜的目数 / 思考时间 / 复盘探险）
  const TERRITORY_ARENA_BADGES = [
    // 1. 🎲 下的盘数
    {
      id: 'arena_play_1',
      name: '初探庄园',
      icon: '🌱',
      dim: 'plays',
      dimLabel: '🎲 下的盘数',
      tier: 'tier-emerald',
      backGlyph: '🌱',
      desc: '在围地竞技场完成第 1 盘正式对局（不论胜负）',
      getProgress: (s) => ({
        current: Math.min(1, s.gamesPlayed),
        target: 1,
        text: `已下 ${Math.min(1, s.gamesPlayed)}/1 盘`,
        ratio: Math.min(1, s.gamesPlayed / 1),
        unlocked: s.gamesPlayed >= 1
      })
    },
    {
      id: 'arena_play_5',
      name: '耕耘小农',
      icon: '🏕️',
      dim: 'plays',
      dimLabel: '🎲 下的盘数',
      tier: 'tier-sapphire',
      backGlyph: '🏕️',
      desc: '围地竞技场累计完成 5 盘对局，输赢都在攒经验！',
      getProgress: (s) => ({
        current: Math.min(5, s.gamesPlayed),
        target: 5,
        text: `已下 ${Math.min(5, s.gamesPlayed)}/5 盘`,
        ratio: Math.min(1, s.gamesPlayed / 5),
        unlocked: s.gamesPlayed >= 5
      })
    },
    {
      id: 'arena_play_15',
      name: '沙场常客',
      icon: '⚔️',
      dim: 'plays',
      dimLabel: '🎲 下的盘数',
      tier: 'tier-amethyst',
      backGlyph: '⚔️',
      desc: '围地竞技场累计完成 15 盘对局，成为庄园常胜勇者',
      getProgress: (s) => ({
        current: Math.min(15, s.gamesPlayed),
        target: 15,
        text: `已下 ${Math.min(15, s.gamesPlayed)}/15 盘`,
        ratio: Math.min(1, s.gamesPlayed / 15),
        unlocked: s.gamesPlayed >= 15
      })
    },
    {
      id: 'arena_play_30',
      name: '常驻棋魂',
      icon: '🏛️',
      dim: 'plays',
      dimLabel: '🎲 下的盘数',
      tier: 'tier-legendary',
      backGlyph: '🏛️',
      desc: '围地竞技场累计完成 30 盘对局，毅力铸就围棋大师',
      getProgress: (s) => ({
        current: Math.min(30, s.gamesPlayed),
        target: 30,
        text: `已下 ${Math.min(30, s.gamesPlayed)}/30 盘`,
        ratio: Math.min(1, s.gamesPlayed / 30),
        unlocked: s.gamesPlayed >= 30
      })
    },

    // 2. 🏆 胜利次数
    {
      id: 'arena_win_1',
      name: '首战告捷',
      icon: '🥇',
      dim: 'wins',
      dimLabel: '🏆 胜利次数',
      tier: 'tier-emerald',
      backGlyph: '🥇',
      desc: '在围地竞技场赢得第 1 场胜利，迈出封侯第一步！',
      getProgress: (s) => ({
        current: Math.min(1, s.wins),
        target: 1,
        text: `已胜 ${Math.min(1, s.wins)}/1 盘`,
        ratio: Math.min(1, s.wins / 1),
        unlocked: s.wins >= 1
      })
    },
    {
      id: 'arena_win_5',
      name: '五城领主',
      icon: '🎖️',
      dim: 'wins',
      dimLabel: '🏆 胜利次数',
      tier: 'tier-sapphire',
      backGlyph: '🎖️',
      desc: '围地竞技场累计赢得 5 场胜利，领地版图不断扩张',
      getProgress: (s) => ({
        current: Math.min(5, s.wins),
        target: 5,
        text: `已胜 ${Math.min(5, s.wins)}/5 盘`,
        ratio: Math.min(1, s.wins / 5),
        unlocked: s.wins >= 5
      })
    },
    {
      id: 'arena_streak_3',
      name: '三连捷报',
      icon: '🔥',
      dim: 'wins',
      dimLabel: '🏆 胜利次数',
      tier: 'tier-amethyst',
      backGlyph: '🔥',
      desc: '在围地竞技场达成 3 连胜，势如破竹无人可挡！',
      getProgress: (s) => ({
        current: Math.min(3, s.maxStreak),
        target: 3,
        text: `最高连胜 ${Math.min(3, s.maxStreak)}/3`,
        ratio: Math.min(1, s.maxStreak / 3),
        unlocked: s.maxStreak >= 3
      })
    },
    {
      id: 'arena_win_15',
      name: '十五城霸主',
      icon: '👑',
      dim: 'wins',
      dimLabel: '🏆 胜利次数',
      tier: 'tier-legendary',
      backGlyph: '👑',
      desc: '围地竞技场累计赢得 15 场胜利，登顶庄园至高王座！',
      getProgress: (s) => ({
        current: Math.min(15, s.wins),
        target: 15,
        text: `已胜 ${Math.min(15, s.wins)}/15 盘`,
        ratio: Math.min(1, s.wins / 15),
        unlocked: s.wins >= 15
      })
    },

    // 3. 📊 胜的目数
    {
      id: 'arena_margin_5',
      name: '稳操胜券',
      icon: '✨',
      dim: 'margin',
      dimLabel: '📊 胜的目数',
      tier: 'tier-emerald',
      backGlyph: '✨',
      desc: '单局围地获胜且净胜对手 ≥ 5 目，稳扎稳打拿捏节奏',
      getProgress: (s) => ({
        current: Math.min(5, s.bestWinMargin),
        target: 5,
        text: `单局最高胜 ${Math.min(5, s.bestWinMargin)}/5 目`,
        ratio: Math.min(1, s.bestWinMargin / 5),
        unlocked: s.bestWinMargin >= 5
      })
    },
    {
      id: 'arena_margin_12',
      name: '大获丰收',
      icon: '🌾',
      dim: 'margin',
      dimLabel: '📊 胜的目数',
      tier: 'tier-sapphire',
      backGlyph: '🌾',
      desc: '单局围地获胜且净胜对手 ≥ 12 目，满仓秋收大获全胜！',
      getProgress: (s) => ({
        current: Math.min(12, s.bestWinMargin),
        target: 12,
        text: `单局最高胜 ${Math.min(12, s.bestWinMargin)}/12 目`,
        ratio: Math.min(1, s.bestWinMargin / 12),
        unlocked: s.bestWinMargin >= 12
      })
    },
    {
      id: 'arena_margin_22',
      name: '铜墙铁壁',
      icon: '🛡️',
      dim: 'margin',
      dimLabel: '📊 胜的目数',
      tier: 'tier-amethyst',
      backGlyph: '🛡️',
      desc: '单局围地获胜且净胜对手 ≥ 22 目，打造固若金汤的大庄园',
      getProgress: (s) => ({
        current: Math.min(22, s.bestWinMargin),
        target: 22,
        text: `单局最高胜 ${Math.min(22, s.bestWinMargin)}/22 目`,
        ratio: Math.min(1, s.bestWinMargin / 22),
        unlocked: s.bestWinMargin >= 22
      })
    },
    {
      id: 'arena_margin_sum_150',
      name: '百目拓疆王',
      icon: '🗺️',
      dim: 'margin',
      dimLabel: '📊 胜的目数',
      tier: 'tier-legendary',
      backGlyph: '🗺️',
      desc: '围地获胜累计净胜总目数 ≥ 150 目，每胜一盘都在积攒大版图',
      getProgress: (s) => ({
        current: Math.min(150, s.totalWinMargin),
        target: 150,
        text: `累计净胜 ${Math.min(150, s.totalWinMargin)}/150 目`,
        ratio: Math.min(1, s.totalWinMargin / 150),
        unlocked: s.totalWinMargin >= 150
      })
    },

    // 4. ⏱️ 思考时间
    {
      id: 'arena_think_calm',
      name: '三思后行',
      icon: '🧘',
      dim: 'think',
      dimLabel: '⏱️ 思考时间',
      tier: 'tier-emerald',
      backGlyph: '🧘',
      desc: '单盘围地平均每手专注思考 ≥ 3 秒并完局，告别随手瞎点',
      getProgress: (s) => ({
        current: Number(Math.min(3, s.bestCalmAvgSec).toFixed(1)),
        target: 3,
        text: `最佳均手 ${Math.min(3, s.bestCalmAvgSec).toFixed(1)}/3.0 秒`,
        ratio: Math.min(1, s.bestCalmAvgSec / 3),
        unlocked: s.bestCalmAvgSec >= 3
      })
    },
    {
      id: 'arena_think_win',
      name: '静思致胜',
      icon: '🧠',
      dim: 'think',
      dimLabel: '⏱️ 思考时间',
      tier: 'tier-sapphire',
      backGlyph: '🧠',
      desc: '单盘平均每手思考 ≥ 4 秒且赢得围地胜利，深思熟虑赢棋！',
      getProgress: (s) => ({
        current: Number(Math.min(4, s.bestCalmWinAvgSec).toFixed(1)),
        target: 4,
        text: `胜局均手 ${Math.min(4, s.bestCalmWinAvgSec).toFixed(1)}/4.0 秒`,
        ratio: Math.min(1, s.bestCalmWinAvgSec / 4),
        unlocked: s.bestCalmWinAvgSec >= 4
      })
    },
    {
      id: 'arena_think_15m',
      name: '专注小棋手',
      icon: '⏳',
      dim: 'think',
      dimLabel: '⏱️ 思考时间',
      tier: 'tier-amethyst',
      backGlyph: '⏳',
      desc: '围地竞技场累计专注思考时长 ≥ 15 分钟，越思越聪明',
      getProgress: (s) => {
        const mins = Math.floor((s.totalThinkSeconds || 0) / 60);
        return {
          current: Math.min(15, mins),
          target: 15,
          text: `已专注 ${Math.min(15, mins)}/15 分钟`,
          ratio: Math.min(1, (s.totalThinkSeconds || 0) / 900),
          unlocked: (s.totalThinkSeconds || 0) >= 900
        };
      }
    },
    {
      id: 'arena_think_60m',
      name: '禅定大宗师',
      icon: '🌌',
      dim: 'think',
      dimLabel: '⏱️ 思考时间',
      tier: 'tier-legendary',
      backGlyph: '🌌',
      desc: '围地累计专注思考 ≥ 60 分钟且赢得 ≥ 5 胜，静气神算登峰造极',
      getProgress: (s) => {
        const mins = Math.floor((s.totalThinkSeconds || 0) / 60);
        const timeRatio = Math.min(1, (s.totalThinkSeconds || 0) / 3600);
        const winRatio = Math.min(1, (s.wins || 0) / 5);
        return {
          current: Math.min(60, mins),
          target: 60,
          text: `${Math.min(60, mins)}/60 分 · ${Math.min(5, s.wins || 0)}/5 胜`,
          ratio: (timeRatio + winRatio) / 2,
          unlocked: (s.totalThinkSeconds || 0) >= 3600 && (s.wins || 0) >= 5
        };
      }
    },

    // 5. 🔍 复盘探险（熊猫时光机互动复盘专属 3D 勋章）
    {
      id: 'arena_review_1',
      name: '时光小旅人',
      icon: '🕰️',
      dim: 'review',
      dimLabel: '🔍 复盘探险',
      tier: 'tier-emerald',
      backGlyph: '🕰️',
      desc: '完成第 1 次围地对局的【熊猫时光机】绘本复盘，学会回头看宝藏',
      getProgress: (s) => ({
        current: Math.min(1, s.reviewsCompleted || 0),
        target: 1,
        text: `已完成 ${Math.min(1, s.reviewsCompleted || 0)}/1 次复盘`,
        ratio: Math.min(1, (s.reviewsCompleted || 0) / 1),
        unlocked: (s.reviewsCompleted || 0) >= 1
      })
    },
    {
      id: 'arena_review_magic_3',
      name: '魔法改写手',
      icon: '🪄',
      dim: 'review',
      dimLabel: '🔍 复盘探险',
      tier: 'tier-sapphire',
      backGlyph: '🪄',
      desc: '在熊猫时光机里亲手点出 3 次「魔法变身招」，把遗憾变成绝招！',
      getProgress: (s) => ({
        current: Math.min(3, s.reviewMagicFound || 0),
        target: 3,
        text: `已变出 ${Math.min(3, s.reviewMagicFound || 0)}/3 次魔法招`,
        ratio: Math.min(1, (s.reviewMagicFound || 0) / 3),
        unlocked: (s.reviewMagicFound || 0) >= 3
      })
    },
    {
      id: 'arena_review_5',
      name: '棋局小侦探',
      icon: '🔎',
      dim: 'review',
      dimLabel: '🔍 复盘探险',
      tier: 'tier-amethyst',
      backGlyph: '🔎',
      desc: '累计完成 5 盘围地时光机复盘，每盘都能发现新惊喜！',
      getProgress: (s) => ({
        current: Math.min(5, s.reviewsCompleted || 0),
        target: 5,
        text: `已完成 ${Math.min(5, s.reviewsCompleted || 0)}/5 次复盘`,
        ratio: Math.min(1, (s.reviewsCompleted || 0) / 5),
        unlocked: (s.reviewsCompleted || 0) >= 5
      })
    },
    {
      id: 'arena_review_master',
      name: '时空大魔导师',
      icon: '🌟',
      dim: 'review',
      dimLabel: '🔍 复盘探险',
      tier: 'tier-legendary',
      backGlyph: '🌟',
      desc: '累计完成 12 次复盘并改写 15 次魔法招（或达成 3 次零漏招完美复盘）',
      getProgress: (s) => {
        const rev = s.reviewsCompleted || 0;
        const mag = s.reviewMagicFound || 0;
        const perf = s.perfectReviews || 0;
        const pathA = (Math.min(1, rev / 12) + Math.min(1, mag / 15)) / 2;
        const pathB = Math.min(1, perf / 3);
        const unlocked = (rev >= 12 && mag >= 15) || perf >= 3;
        return {
          current: Math.min(15, mag),
          target: 15,
          text: perf >= 3
            ? `完美复盘 ${perf}/3 次`
            : `${Math.min(12, rev)}/12 复盘 · ${Math.min(15, mag)}/15 魔法招`,
          ratio: unlocked ? 1 : Math.max(pathA, pathB),
          unlocked
        };
      }
    }
  ];
  if (typeof window !== 'undefined') {
    window.TERRITORY_ARENA_BADGES = TERRITORY_ARENA_BADGES;
  }

  // 根据历史迁移的统计数据回填已达标的基础围地勋章
  function syncMigratedArenaBadges() {
    ensureTerritoryStats();
    const s = userProgress.territoryStats;
    TERRITORY_ARENA_BADGES.forEach(b => {
      if (b.getProgress(s).unlocked && !userProgress.territoryBadges.includes(b.id)) {
        userProgress.territoryBadges.push(b.id);
        if (!userProgress.badgeEarnedDates[b.id]) {
          userProgress.badgeEarnedDates[b.id] = getTodayDateKey();
        }
      }
    });
  }
  syncMigratedArenaBadges();

  // 六大庄园实战趣味挑战勋章
  const SPECIAL_BADGE_DEFINITIONS = [
    { name: '不战而胜', icon: '🕊️', desc: '庄园争夺战吃子≤1颗却靠围地获胜' },
    { name: '庄园大丰收', icon: '🌾', desc: '庄园争夺战单局围出≥25目获胜' },
    { name: '逆风翻盘王', icon: '⚖️', desc: '庄园争夺战曾落后5目以上最终逆转' },
    { name: '每日打卡能手', icon: '🎯', desc: '完成任意1次【每日三题】全部打卡' },
    { name: '错题终结者', icon: '📌', desc: '成功清空一次【错题本】全部题目' },
    { name: '小小复盘家', icon: '🔍', desc: '使用【熊猫带我复盘】回顾对局' }
  ];

  // 六大庄园法宝与能力装备定义（与勋章、专题皇冠、庄园争夺战联动）
  const WEAPON_DEFINITIONS = [
    {
      id: 'radar',
      name: '千里眼雷达',
      icon: '🗺️',
      desc: '庄园争夺战自动开启势力光晕，领地大小一眼看穿',
      unlockDesc: '集齐5枚勋章 或 通关第31关',
      targetPuzzleIdx: 30,
      check: () => userProgress.unlockedBadges.length >= 5 || userProgress.passedPuzzles.includes(31)
    },
    {
      id: 'scale',
      name: '黄金天平',
      icon: '⚖️',
      desc: '解锁实时【庄园领地天平】，随时感知领先/落后目数',
      unlockDesc: '集齐15枚勋章 或 赢1局庄园争夺战',
      targetPuzzleIdx: 50,
      check: () => userProgress.unlockedBadges.length >= 15 || (userProgress.territoryWins || 0) >= 1
    },
    {
      id: 'telescope',
      name: '大场望远镜',
      icon: '🔭',
      desc: '每局可用2次：一键标出全盘最值钱的3个战略热区',
      unlockDesc: '集齐25枚勋章 或 通关31~40关任意5关',
      targetPuzzleIdx: 30,
      check: () => userProgress.unlockedBadges.length >= 25 || userProgress.passedPuzzles.filter(id => id >= 31 && id <= 40).length >= 5
    },
    {
      id: 'golden_seal',
      name: '筑城金印',
      icon: '🏰',
      desc: '单手扩地≥4目时落子绽放金色筑城光环与喝彩',
      unlockDesc: '获任意1枚专题皇冠 或 赢3局庄园争夺战',
      targetPuzzleIdx: 51,
      check: () => getUnlockedCrowns().length >= 1 || (userProgress.territoryWins || 0) >= 3
    },
    {
      id: 'time_mirror',
      name: '时光回溯镜',
      icon: '🌊',
      desc: '局后复盘解锁【局势转折点】与每手领地走势条',
      unlockDesc: '集齐35枚勋章 或 通关51~60关任意1关',
      targetPuzzleIdx: 50,
      check: () => userProgress.unlockedBadges.length >= 35 || userProgress.passedPuzzles.some(id => id >= 51 && id <= 60)
    },
    {
      id: 'marshal_flag',
      name: '大元帅令旗',
      icon: '👑',
      desc: '解锁庄园争夺战【全盘大元帅】尊贵星位徽记特效',
      unlockDesc: '获【控盘大宗师皇冠】或【不战而胜】勋章',
      targetPuzzleIdx: 59,
      check: () => getUnlockedCrowns().some(c => c.id === 'crown_6') || (userProgress.specialBadges || []).includes('不战而胜')
    }
  ];

  function getUnlockedCrowns() {
    return CROWN_DEFINITIONS.filter(c => {
      for (let id = c.range[0]; id <= c.range[1]; id++) {
        if (!userProgress.passedPuzzles.includes(id)) return false;
      }
      return true;
    });
  }

  function isWeaponUnlocked(weaponId) {
    const w = WEAPON_DEFINITIONS.find(item => item.id === weaponId);
    return w ? w.check() : false;
  }

  function awardSpecialBadge(badgeName) {
    if (!Array.isArray(userProgress.specialBadges)) userProgress.specialBadges = [];
    if (!userProgress.specialBadges.includes(badgeName)) {
      userProgress.specialBadges.push(badgeName);
      userProgress.stars += 5;
      saveProgress();
      return true;
    }
    return false;
  }

  // 后台静默思考计时器（零压迫感、切后台自动暂停、单手上限45秒防挂机）
  function resetPlayerThinkTimer() {
    playerTurnStartAt = null;
    pausedTurnElapsed = 0;
    matchThinkSeconds = 0;
    matchPlayerMoves = 0;
  }

  function startPlayerThinkTimer() {
    if (currentMode !== 'match' || isCaptureGameMode || isReviewMode) return;
    pausedTurnElapsed = 0;
    playerTurnStartAt = Date.now();
  }

  function pausePlayerThinkTimer() {
    if (playerTurnStartAt !== null) {
      pausedTurnElapsed += Date.now() - playerTurnStartAt;
      playerTurnStartAt = null;
    }
  }

  function resumePlayerThinkTimer() {
    if (currentMode === 'match' && !isCaptureGameMode && !isReviewMode && engine.turn === BLACK && !isAITurn && playerTurnStartAt === null) {
      playerTurnStartAt = Date.now();
    }
  }

  function recordPlayerThinkMove() {
    if (isCaptureGameMode) return;
    let rawMs = pausedTurnElapsed;
    if (playerTurnStartAt !== null) {
      rawMs += Date.now() - playerTurnStartAt;
    }
    const clampedSec = Math.min(45, Math.max(0.5, rawMs / 1000));
    matchThinkSeconds += clampedSec;
    matchPlayerMoves += 1;
    playerTurnStartAt = null;
    pausedTurnElapsed = 0;
  }

  if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        pausePlayerThinkTimer();
      } else {
        resumePlayerThinkTimer();
      }
    });
  }

  // 从未解锁的围地竞技场勋章中找出进度最接近（ratio 最高）的一枚作为激励钩子
  function getNextArenaBadgeHint() {
    ensureTerritoryStats();
    const s = userProgress.territoryStats;
    const lockedList = TERRITORY_ARENA_BADGES.filter(b => !userProgress.territoryBadges.includes(b.id));
    if (lockedList.length === 0) {
      return `🏆 恭喜！你已集齐全部 ${TERRITORY_ARENA_BADGES.length} 枚围地竞技场专属勋章，堪称庄园无双大元帅！`;
    }
    const candidates = lockedList.map(b => ({ badge: b, prog: b.getProgress(s) }));
    candidates.sort((a, b) => b.prog.ratio - a.prog.ratio);
    const best = candidates[0];
    return `🎯 下一枚勋章触手可及：【${best.badge.icon} ${best.badge.name}】（${best.prog.text}）`;
  }

  // 获取复盘探险维度最接近解锁的一枚 3D 勋章（用于在绘本故事卡中激励小朋友）
  function getNextReviewBadgeInfo() {
    ensureTerritoryStats();
    const s = userProgress.territoryStats;
    const reviewBadges = TERRITORY_ARENA_BADGES.filter(b => b.dim === 'review');
    const locked = reviewBadges.filter(b => !userProgress.territoryBadges.includes(b.id));
    if (locked.length === 0) {
      return { allUnlocked: true, badge: reviewBadges[reviewBadges.length - 1], prog: { ratio: 1, text: '4/4 复盘勋章已全部集齐！' } };
    }
    const ranked = locked.map(b => ({ badge: b, prog: b.getProgress(s) }));
    ranked.sort((a, b) => b.prog.ratio - a.prog.ratio);
    return { allUnlocked: false, badge: ranked[0].badge, prog: ranked[0].prog };
  }

  // 弹出围地竞技场 3D 勋章解锁喜报弹窗（复盘中达标时即时奖励）
  function showArenaBadgeUnlockCelebration(badge, onConfirm) {
    if (!badgeModal || !badge) {
      if (onConfirm) onConfirm();
      return;
    }
    if (badgeModalIcon) badgeModalIcon.textContent = badge.icon || '🏅';
    if (badgeModalTitle) badgeModalTitle.textContent = `点亮 3D 勋章【${badge.name}】！`;
    if (badgeModalDesc) {
      badgeModalDesc.innerHTML = `哇塞！你在熊猫时光机复盘中表现超棒！<br><span style="color:#d35400;font-weight:800;">【${badge.icon} ${badge.name}】3D 立体勋章已在勋章馆点亮，快去转一转放礼花吧！</span><br><br><span style="color:#747d8c;font-size:15px;line-height:1.5;">${badge.desc}</span>`;
    }
    badgeModal.classList.add('show');
    if (typeof SoundEffects.playBadgeSpin === 'function') {
      SoundEffects.playBadgeSpin(badge.tier || 'tier-emerald', 2);
    }
    if (badgeUnlockEmblemStage) {
      spawnBadgeParticles(badgeUnlockEmblemStage, badge.tier || 'tier-emerald', 2, true);
      badgeUnlockEmblemStage.onclick = () => {
        spawnBadgeParticles(badgeUnlockEmblemStage, badge.tier || 'tier-emerald', 2, true);
        if (typeof SoundEffects.playBadgeSpin === 'function') {
          SoundEffects.playBadgeSpin(badge.tier || 'tier-emerald', 2);
        }
      };
    }
    if (btnBadgeModalConfirm) {
      btnBadgeModalConfirm.onclick = () => {
        SoundEffects.playClick();
        badgeModal.classList.remove('show');
        if (onConfirm) onConfirm();
      };
    }
  }

  // 推进复盘探险 3D 勋章进度并检测即时解锁
  function evaluateReviewArenaBadges({ completedReview = false, magicFoundDelta = 0, isPerfectReview = false } = {}) {
    if (isCaptureGameMode) return [];
    ensureTerritoryStats();
    const s = userProgress.territoryStats;
    if (completedReview) s.reviewsCompleted = (s.reviewsCompleted || 0) + 1;
    if (magicFoundDelta > 0) s.reviewMagicFound = (s.reviewMagicFound || 0) + magicFoundDelta;
    if (isPerfectReview) s.perfectReviews = (s.perfectReviews || 0) + 1;

    const newlyEarned = [];
    const todayKey = getTodayDateKey();
    TERRITORY_ARENA_BADGES.forEach(b => {
      if (b.dim === 'review' && !userProgress.territoryBadges.includes(b.id) && b.getProgress(s).unlocked) {
        userProgress.territoryBadges.push(b.id);
        userProgress.badgeEarnedDates[b.id] = todayKey;
        userProgress.stars += 5;
        newlyEarned.push(b);
      }
    });

    saveProgress();
    renderBadges();
    if (newlyEarned.length > 0) {
      newlyEarned.forEach(b => {
        if (!reviewSessionEarnedBadges.some(item => item.id === b.id)) {
          reviewSessionEarnedBadges.push(b);
        }
      });
      showArenaBadgeUnlockCelebration(newlyEarned[0]);
    }
    return newlyEarned;
  }

  // 围地竞技场终局四维结算（下的盘数 / 胜利次数 / 胜的目数 / 思考时间）
  function evaluateTerritoryArenaMatch(playerWon, finalEst, isEarlySettlement = false) {
    ensureTerritoryStats();
    const totalPlies = matchMoveLog.length;
    const isValidArenaGame = !isEarlySettlement || totalPlies >= 10;

    if (!isValidArenaGame) {
      return {
        counted: false,
        newlyEarned: [],
        reportText: `\n💡 本局共 ${totalPlies} 手（提前结算满 10 手即可计入【围地竞技场】盘数、胜目与思考勋章）`
      };
    }

    const s = userProgress.territoryStats;
    const diffMargin = finalEst ? Math.max(0, finalEst.blackScore - finalEst.whiteScore) : 0;
    const avgThinkSec = matchPlayerMoves > 0 ? matchThinkSeconds / matchPlayerMoves : 0;
    const matchMinsText = matchThinkSeconds >= 60
      ? `${Math.floor(matchThinkSeconds / 60)}分${Math.round(matchThinkSeconds % 60)}秒`
      : `${Math.round(matchThinkSeconds)}秒`;

    s.gamesPlayed += 1;
    s.totalThinkSeconds += Math.round(matchThinkSeconds);
    if (avgThinkSec > s.bestCalmAvgSec) s.bestCalmAvgSec = Number(avgThinkSec.toFixed(1));

    if (playerWon) {
      s.wins += 1;
      s.currentStreak += 1;
      if (s.currentStreak > s.maxStreak) s.maxStreak = s.currentStreak;
      if (diffMargin > s.bestWinMargin) s.bestWinMargin = diffMargin;
      s.totalWinMargin += diffMargin;
      if (avgThinkSec > s.bestCalmWinAvgSec) s.bestCalmWinAvgSec = Number(avgThinkSec.toFixed(1));
    } else {
      s.currentStreak = 0;
    }

    const newlyEarned = [];
    const todayKey = getTodayDateKey();
    TERRITORY_ARENA_BADGES.forEach(b => {
      if (!userProgress.territoryBadges.includes(b.id) && b.getProgress(s).unlocked) {
        userProgress.territoryBadges.push(b.id);
        userProgress.badgeEarnedDates[b.id] = todayKey;
        userProgress.stars += 5;
        newlyEarned.push(b);
      }
    });

    const nextHint = getNextArenaBadgeHint();
    const scoreSummary = playerWon
      ? `净胜 +${diffMargin} 目`
      : `我方 ${finalEst ? finalEst.blackScore : 0} 目`;
    const reportLines = [
      `📊 围地四维战报：第 ${s.gamesPlayed} 盘 ｜ ${scoreSummary} ｜ 专注思考 ${matchMinsText}（均手 ${avgThinkSec.toFixed(1)}秒）`
    ];
    if (newlyEarned.length > 0) {
      reportLines.push(`🎖️ 解锁围地竞技场勋章：${newlyEarned.map(b => `${b.icon} ${b.name}`).join('、')}！`);
    }
    reportLines.push(nextHint);

    return {
      counted: true,
      newlyEarned,
      reportText: `\n${reportLines.join('\n')}`
    };
  }

  // 构建真 3D 双面立体勋章圆盾 HTML
  function build3DMedallionHTML({ icon, unlocked, backGlyph = '★', backTag = '围棋荣耀' }) {
    return `
      <div class="badge-medallion-stage">
        <div class="badge-medallion-3d">
          <div class="badge-face badge-face-front">
            <div class="badge-icon">${icon}</div>
            <div class="badge-holo-prism"></div>
            <div class="badge-foil-sweep"></div>
          </div>
          <div class="badge-face badge-face-back">
            <span class="badge-back-glyph">${backGlyph || icon}</span>
            <span class="badge-back-tag">${backTag}</span>
          </div>
        </div>
        ${unlocked ? '' : '<span class="badge-lock-tag">🔒</span>'}
      </div>
    `;
  }

  // 全屏 Canvas 2D 物理彩带烟花 + 流星光尾引擎（按需运行，无粒子时自动休眠零开销）
  let badgeFxParticles = [];
  let badgeFxFlares = [];
  let badgeFxRafId = null;

  function getStageScreenCenter(stageEl) {
    const winW = (typeof window !== 'undefined' && window.innerWidth) ? window.innerWidth : 800;
    const winH = (typeof window !== 'undefined' && window.innerHeight) ? window.innerHeight : 600;
    if (stageEl && typeof stageEl.getBoundingClientRect === 'function') {
      const r = stageEl.getBoundingClientRect();
      if (r && r.width > 0 && r.height > 0) {
        return { cx: r.left + r.width / 2, cy: r.top + r.height / 2 };
      }
    }
    return { cx: winW / 2, cy: winH / 2 };
  }

  function startBadgeFxLoop() {
    if (badgeFxRafId !== null) return;
    const fxCanvas = typeof document !== 'undefined' ? document.getElementById('badgeFxCanvas') : null;
    if (!fxCanvas || typeof fxCanvas.getContext !== 'function') {
      badgeFxParticles = [];
      badgeFxFlares = [];
      return;
    }
    const fCtx = fxCanvas.getContext('2d');
    if (!fCtx) {
      badgeFxParticles = [];
      badgeFxFlares = [];
      return;
    }

    const tick = () => {
      const winW = (typeof window !== 'undefined' && window.innerWidth) ? window.innerWidth : 800;
      const winH = (typeof window !== 'undefined' && window.innerHeight) ? window.innerHeight : 600;
      const dpr = Math.min((typeof window !== 'undefined' && window.devicePixelRatio) || 1, 2);
      const targetW = Math.floor(winW * dpr);
      const targetH = Math.floor(winH * dpr);
      if (fxCanvas.width !== targetW || fxCanvas.height !== targetH) {
        fxCanvas.width = targetW;
        fxCanvas.height = targetH;
      }

      try {
        fCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fCtx.clearRect(0, 0, winW, winH);

        // 1. 绘制中心镜头十字星芒闪光
        for (let i = badgeFxFlares.length - 1; i >= 0; i--) {
          const fl = badgeFxFlares[i];
          fl.life += 1;
          const t = fl.life / fl.maxLife;
          if (t >= 1) {
            badgeFxFlares.splice(i, 1);
            continue;
          }
          const alpha = (1 - t) * 0.85;
          const r = fl.maxR * Math.sin(t * Math.PI);
          fCtx.save();
          fCtx.globalAlpha = alpha;
          fCtx.translate(fl.x, fl.y);
          fCtx.rotate(fl.rot + t * 0.7);
          fCtx.fillStyle = fl.color;
          // 十字星芒菱形
          for (let arm = 0; arm < 2; arm++) {
            fCtx.rotate(Math.PI / 2);
            fCtx.beginPath();
            fCtx.moveTo(-r, 0);
            fCtx.lineTo(0, -r * 0.14);
            fCtx.lineTo(r, 0);
            fCtx.lineTo(0, r * 0.14);
            fCtx.closePath();
            fCtx.fill();
          }
          fCtx.restore();
        }

        // 2. 绘制 3D 翻滚金属彩带与流星彗尾星芒
        for (let i = badgeFxParticles.length - 1; i >= 0; i--) {
          const p = badgeFxParticles[i];
          p.life += 1;
          if (p.life >= p.maxLife) {
            badgeFxParticles.splice(i, 1);
            continue;
          }
          p.vx *= p.drag;
          p.vy = p.vy * p.drag + p.gravity;
          p.x += p.vx;
          p.y += p.vy;
          p.tilt += p.tiltSpeed;
          p.rot += p.rotSpeed;

          const progress = p.life / p.maxLife;
          const alpha = progress < 0.7 ? 1 : Math.max(0, 1 - (progress - 0.7) / 0.3);

          if (p.kind === 'comet') {
            p.trail.push({ x: p.x, y: p.y });
            if (p.trail.length > 5) p.trail.shift();

            fCtx.save();
            fCtx.globalAlpha = alpha * 0.75;
            if (p.trail.length >= 2) {
              fCtx.strokeStyle = p.color;
              fCtx.lineWidth = p.size * 0.65;
              fCtx.beginPath();
              fCtx.moveTo(p.trail[0].x, p.trail[0].y);
              for (let k = 1; k < p.trail.length; k++) {
                fCtx.lineTo(p.trail[k].x, p.trail[k].y);
              }
              fCtx.stroke();
            }
            fCtx.globalAlpha = alpha;
            fCtx.translate(p.x, p.y);
            fCtx.rotate(p.rot);
            fCtx.fillStyle = p.color;
            // 四角星芒
            const sr = p.size;
            fCtx.beginPath();
            for (let s = 0; s < 4; s++) {
              const a1 = (s * Math.PI) / 2;
              const a2 = a1 + Math.PI / 4;
              if (s === 0) fCtx.moveTo(Math.cos(a1) * sr, Math.sin(a1) * sr);
              else fCtx.lineTo(Math.cos(a1) * sr, Math.sin(a1) * sr);
              fCtx.lineTo(Math.cos(a2) * sr * 0.36, Math.sin(a2) * sr * 0.36);
            }
            fCtx.closePath();
            fCtx.fill();
            fCtx.restore();
          } else {
            // 3D 翻滚彩带 / 圆形星尘
            fCtx.save();
            fCtx.globalAlpha = alpha;
            fCtx.translate(p.x, p.y);
            fCtx.rotate(p.rot);
            const scaleY = Math.cos(p.tilt);
            fCtx.fillStyle = p.color;
            if (p.kind === 'dust') {
              fCtx.beginPath();
              fCtx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
              fCtx.fill();
            } else {
              fCtx.fillRect(-p.w / 2, (-p.h / 2) * scaleY, p.w, Math.max(1.5, Math.abs(p.h * scaleY)));
            }
            fCtx.restore();
          }
        }
      } catch (_) {
        badgeFxParticles = [];
        badgeFxFlares = [];
      }

      if (badgeFxParticles.length > 0 || badgeFxFlares.length > 0) {
        badgeFxRafId = requestAnimationFrame(tick);
      } else {
        try {
          fCtx.clearRect(0, 0, winW, winH);
        } catch (_) {}
        badgeFxRafId = null;
      }
    };

    badgeFxRafId = requestAnimationFrame(tick);
  }

  function launchBadgeFireworks(stageEl, tierClass = 'tier-emerald', combo = 1, isLarge = false) {
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      try {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      } catch (_) {}
    }
    const { cx, cy } = getStageScreenCenter(stageEl);
    const paletteMap = {
      'tier-emerald': ['#2ed573', '#ffd32a', '#7bed9f', '#00d2d3', '#ffffff'],
      'tier-sapphire': ['#1e90ff', '#70a1ff', '#00d2d3', '#ffd32a', '#ffffff'],
      'tier-amethyst': ['#9b59b6', '#ff6b81', '#d980fa', '#ffd32a', '#70a1ff'],
      'tier-legendary': ['#ffd32a', '#ff9f43', '#ff6b81', '#2ed573', '#1e90ff', '#a55eea']
    };
    const colors = paletteMap[tierClass] || paletteMap['tier-emerald'];

    // 中心十字星芒闪光
    badgeFxFlares.push({
      x: cx,
      y: cy,
      maxR: (isLarge ? 105 : 68) + combo * 14,
      rot: Math.random() * Math.PI,
      color: combo >= 3 ? '#ffd32a' : colors[0],
      life: 0,
      maxLife: 18 + combo * 3
    });

    const totalCount = (isLarge ? 48 : 34) + Math.min(Math.max(combo - 1, 0), 2) * 14;
    for (let i = 0; i < totalCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const isComet = i % 3 === 0;
      const speedBase = (isLarge ? 5.2 : 3.8) + combo * 0.9;
      const speed = speedBase * (0.45 + Math.random() * 0.95);
      badgeFxParticles.push({
        kind: isComet ? 'comet' : 'confetti',
        x: cx + (Math.random() - 0.5) * 18,
        y: cy + (Math.random() - 0.5) * 18,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (isLarge ? 3.2 : 2.4),
        gravity: isComet ? 0.16 : 0.24,
        drag: isComet ? 0.96 : 0.985,
        size: (isLarge ? 8 : 6.5) + Math.random() * 4,
        w: 6 + Math.random() * 5,
        h: 4 + Math.random() * 3,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.28,
        tilt: Math.random() * Math.PI * 2,
        tiltSpeed: 0.14 + Math.random() * 0.2,
        color: colors[i % colors.length],
        trail: [],
        life: 0,
        maxLife: 42 + Math.floor(Math.random() * 26)
      });
    }

    // 防止连续猛点颗粒过多
    if (badgeFxParticles.length > 220) {
      badgeFxParticles = badgeFxParticles.slice(badgeFxParticles.length - 220);
    }
    startBadgeFxLoop();
  }

  function launchLockedSparkles(stageEl) {
    const { cx, cy } = getStageScreenCenter(stageEl);
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * 2 * i) / 8 + Math.random() * 0.3;
      const sp = 1.6 + Math.random() * 1.6;
      badgeFxParticles.push({
        kind: 'dust',
        x: cx,
        y: cy,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 1.2,
        gravity: 0.12,
        drag: 0.96,
        size: 5 + Math.random() * 3,
        w: 4,
        h: 4,
        rot: 0,
        rotSpeed: 0,
        tilt: 0,
        tiltSpeed: 0,
        color: i % 2 === 0 ? '#dfe6e9' : '#ffeaa7',
        trail: [],
        life: 0,
        maxLife: 24 + Math.floor(Math.random() * 10)
      });
    }
    startBadgeFxLoop();
  }

  // 生成圣光旋转射线、3层扩散光环、连击狂欢气泡与星光粒子爆裂效果
  function spawnBadgeParticles(stageEl, tierClass = 'tier-emerald', combo = 1, isLarge = false, toastText = null) {
    if (!stageEl || typeof document.createElement !== 'function') return;

    if (typeof stageEl.querySelectorAll === 'function') {
      stageEl.querySelectorAll('.badge-shockwave-ring, .badge-spark-particle, .badge-burst-rays, .badge-combo-toast').forEach(node => {
        if (typeof node.remove === 'function') node.remove();
      });
    }

    // 旋转圣光射线盘
    const rays = document.createElement('span');
    rays.className = 'badge-burst-rays';
    stageEl.appendChild(rays);

    // 3层彩色扩散冲击波光环
    const ring1 = document.createElement('span');
    ring1.className = 'badge-shockwave-ring';
    const ring2 = document.createElement('span');
    ring2.className = 'badge-shockwave-ring ring-secondary';
    const ring3 = document.createElement('span');
    ring3.className = 'badge-shockwave-ring ring-tertiary';
    stageEl.appendChild(ring1);
    stageEl.appendChild(ring2);
    stageEl.appendChild(ring3);

    // 漂浮连击狂欢气泡
    const toast = document.createElement('span');
    toast.className = `badge-combo-toast ${combo >= 3 ? 'toast-combo-3' : (combo === 2 ? 'toast-combo-2' : '')}`;
    if (toastText) {
      toast.textContent = toastText;
    } else if (combo >= 3) {
      toast.textContent = `🌈 x${combo} 超新星爆发！`;
    } else if (combo === 2) {
      toast.textContent = '🔥 x2 炫彩连转！';
    } else {
      const praiseList = ['✨ 璀璨闪耀！', '💫 酷炫旋转！', '🌟 荣耀绽放！'];
      toast.textContent = praiseList[Math.floor(Math.random() * praiseList.length)];
    }
    stageEl.appendChild(toast);

    const paletteMap = {
      'tier-emerald': ['#2ed573', '#ffd32a', '#7bed9f', '#ffffff'],
      'tier-sapphire': ['#1e90ff', '#70a1ff', '#00d2d3', '#ffffff'],
      'tier-amethyst': ['#9b59b6', '#ff6b81', '#d980fa', '#ffd32a'],
      'tier-legendary': ['#ffd32a', '#ff9f43', '#ff6b81', '#2ed573']
    };
    const colors = paletteMap[tierClass] || paletteMap['tier-emerald'];
    const symbols = ['✦', '★', '●', '✧', '✨'];
    const count = (isLarge ? 18 : 12) + Math.min(Math.max(combo - 1, 0), 2) * 4;
    const minR = isLarge ? 74 : 46;
    const maxR = isLarge ? 132 : 84;

    const spawned = [rays, ring1, ring2, ring3, toast];
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'badge-spark-particle';
      p.textContent = symbols[i % symbols.length];
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const dist = minR + Math.random() * (maxR - minR);
      const tx = Math.round(Math.cos(angle) * dist);
      const ty = Math.round(Math.sin(angle) * dist);
      const rot = Math.round(140 + Math.random() * 280);
      if (p.style && typeof p.style.setProperty === 'function') {
        p.style.setProperty('--tx', `${tx}px`);
        p.style.setProperty('--ty', `${ty}px`);
        p.style.setProperty('--rot', `${rot}deg`);
        p.style.setProperty('--p-color', colors[i % colors.length]);
      }
      stageEl.appendChild(p);
      spawned.push(p);
    }

    setTimeout(() => {
      spawned.forEach(node => {
        if (node && typeof node.remove === 'function') node.remove();
      });
    }, 1060);
  }

  const stageSpinTimers = new WeakMap();
  const stageLockTimers = new WeakMap();
  const cardJuicyTimers = new WeakMap();

  // 触发 3D 双面勋章点击旋转（3 阶连击超新星旋风 + 全屏物理彩带烟花 / 未解锁柔和星尘提示）
  function triggerBadgeSpin(stageEl, { unlocked = false, tierClass = 'tier-emerald', comboKey = 'default', isLarge = false, progressText = '' } = {}) {
    if (!stageEl || !stageEl.classList) return;

    const parentCard = typeof stageEl.closest === 'function'
      ? stageEl.closest('.badge-item, .weapon-card, .crown-card')
      : null;

    if (!unlocked) {
      const prevLockTimer = stageLockTimers.get(stageEl);
      if (prevLockTimer) clearTimeout(prevLockTimer);
      stageEl.classList.remove('is-locked-shake');
      void stageEl.offsetWidth;
      stageEl.classList.add('is-locked-shake');
      if (typeof document.createElement === 'function') {
        if (typeof stageEl.querySelectorAll === 'function') {
          stageEl.querySelectorAll('.badge-combo-toast').forEach(n => {
            if (typeof n.remove === 'function') n.remove();
          });
        }
        const lockToast = document.createElement('span');
        lockToast.className = 'badge-combo-toast toast-locked';
        lockToast.textContent = progressText ? `🔒 ${progressText}` : '🔒 加油，即将点亮！';
        stageEl.appendChild(lockToast);
        setTimeout(() => {
          if (lockToast && typeof lockToast.remove === 'function') lockToast.remove();
        }, 1060);
      }
      launchLockedSparkles(stageEl);
      if (typeof SoundEffects.playBadgeLocked === 'function') {
        SoundEffects.playBadgeLocked();
      }
      stageLockTimers.set(stageEl, setTimeout(() => {
        if (stageEl.classList) stageEl.classList.remove('is-locked-shake');
        stageLockTimers.delete(stageEl);
      }, 520));
      return;
    }

    const prevSpinTimer = stageSpinTimers.get(stageEl);
    if (prevSpinTimer) clearTimeout(prevSpinTimer);

    const now = Date.now();
    const prev = badgeSpinCombos.get(comboKey);
    const combo = prev && (now - prev.time < 1500) ? Math.min(prev.combo + 1, 3) : 1;
    badgeSpinCombos.set(comboKey, { combo, time: now });

    stageEl.classList.remove('is-spinning', 'is-super-spinning', 'is-max-spinning');
    void stageEl.offsetWidth;
    const spinClass = combo >= 3 ? 'is-max-spinning' : (combo === 2 ? 'is-super-spinning' : 'is-spinning');
    stageEl.classList.add(spinClass);

    if (parentCard && parentCard.classList) {
      const prevJuicy = cardJuicyTimers.get(parentCard);
      if (prevJuicy) clearTimeout(prevJuicy);
      parentCard.classList.remove('badge-card-juicy');
      void parentCard.offsetWidth;
      parentCard.classList.add('badge-card-juicy');
      cardJuicyTimers.set(parentCard, setTimeout(() => {
        if (parentCard.classList) parentCard.classList.remove('badge-card-juicy');
        cardJuicyTimers.delete(parentCard);
      }, 600));
    }

    spawnBadgeParticles(stageEl, tierClass, combo, isLarge);
    launchBadgeFireworks(stageEl, tierClass, combo, isLarge);
    if (typeof SoundEffects.playBadgeSpin === 'function') {
      SoundEffects.playBadgeSpin(tierClass, combo);
    }

    stageSpinTimers.set(stageEl, setTimeout(() => {
      if (stageEl.classList) {
        stageEl.classList.remove('is-spinning', 'is-super-spinning', 'is-max-spinning');
      }
      stageSpinTimers.delete(stageEl);
    }, 1180));
  }

  // 打开 3D 荣誉鉴赏台弹窗
  function openBadgeInspectModal(meta) {
    if (!badgeInspectModal || !meta) return;
    currentInspectBadgeMeta = meta;
    const tierNames = {
      'tier-emerald': '翠玉荣耀',
      'tier-sapphire': '曜蓝荣耀',
      'tier-amethyst': '紫金荣耀',
      'tier-legendary': '传奇至尊'
    };
    if (inspectBadgeCategory) inspectBadgeCategory.textContent = meta.categoryLabel || '🏅 荣誉勋章';
    if (inspectBadgeTier) inspectBadgeTier.textContent = meta.unlocked ? (tierNames[meta.tierClass] || '已点亮') : '🔒 待点亮';
    if (inspectBadgeName) inspectBadgeName.textContent = `${meta.icon} ${meta.name}`;
    if (inspectBadgeDesc) inspectBadgeDesc.textContent = meta.desc || '';
    if (inspectBadgeMeta) {
      const earnedDate = userProgress.badgeEarnedDates && userProgress.badgeEarnedDates[meta.comboKey];
      inspectBadgeMeta.textContent = meta.unlocked
        ? (earnedDate ? `✨ 点亮于 ${earnedDate} · 连点大勋章有超新星烟花特效！` : '✨ 已点亮荣誉 · 连点大勋章有超新星烟花特效！')
        : `🎯 解锁条件：${meta.progressText || meta.desc}`;
    }

    if (inspectMedallionStage) {
      inspectMedallionStage.className = `badge-medallion-stage inspect-medallion-stage ${meta.unlocked ? `unlocked ${meta.tierClass || 'tier-emerald'}` : ''}`;
      inspectMedallionStage.innerHTML = `
        <div class="badge-medallion-3d">
          <div class="badge-face badge-face-front" style="${meta.unlocked ? '' : 'filter: grayscale(85%); opacity: 0.7;'}">
            <div class="badge-icon">${meta.icon}</div>
            <div class="badge-holo-prism"></div>
            <div class="badge-foil-sweep"></div>
          </div>
          <div class="badge-face badge-face-back">
            <span class="badge-back-glyph">${meta.backGlyph || meta.icon}</span>
            <span class="badge-back-tag">${meta.backTag || '围棋荣耀'}</span>
          </div>
        </div>
        ${meta.unlocked ? '' : '<span class="badge-lock-tag">🔒</span>'}
      `;
      // 鉴赏台内部允许随时旋转欣赏正反面立体工艺
      inspectMedallionStage.onclick = () => {
        triggerBadgeSpin(inspectMedallionStage, {
          unlocked: true,
          tierClass: meta.tierClass || 'tier-legendary',
          comboKey: `inspect_${meta.comboKey}`,
          isLarge: true
        });
      };
    }

    badgeInspectModal.classList.add('show');
    if (inspectMedallionStage) {
      setTimeout(() => {
        triggerBadgeSpin(inspectMedallionStage, {
          unlocked: true,
          tierClass: meta.tierClass || 'tier-legendary',
          comboKey: `inspect_open_${meta.comboKey}`,
          isLarge: true
        });
      }, 120);
    }
  }

  // 为任意勋章卡片绑定点击 3D 旋转 + 右上角 🔍 鉴赏台交互
  function attachBadgeCardInteraction(card, meta) {
    if (!card) return;
    if (typeof document.createElement === 'function') {
      const inspectBtn = document.createElement('button');
      inspectBtn.type = 'button';
      inspectBtn.className = 'badge-inspect-btn';
      inspectBtn.title = '3D 放大鉴赏';
      inspectBtn.textContent = '🔍';
      inspectBtn.onclick = (e) => {
        if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
        SoundEffects.playClick();
        openBadgeInspectModal(meta);
      };
      card.appendChild(inspectBtn);
    }

    card.onclick = () => {
      const stageEl = typeof card.querySelector === 'function' ? card.querySelector('.badge-medallion-stage') : null;
      triggerBadgeSpin(stageEl, {
        unlocked: !!meta.unlocked,
        tierClass: meta.tierClass || 'tier-emerald',
        comboKey: meta.comboKey || meta.name,
        progressText: meta.progressText || ''
      });
    };
  }

  function getPlayerRankTitle() {
    const total = userProgress.unlockedBadges.length;
    const hasMasterCrown = getUnlockedCrowns().some(c => c.id === 'crown_6');
    if (hasMasterCrown || total >= 51) return '🗺️ 控盘大元帅';
    if (total >= 36) return '🏰 庄园小领主';
    if (total >= 16) return '⚔️ 战术小猎手';
    return '🌱 启蒙小棋童';
  }

  function updateManorScale() {
    if (!manorScaleBar) return;
    const show = currentMode === 'match' && !isCaptureGameMode && isWeaponUnlocked('scale');
    manorScaleBar.style.display = show ? 'block' : 'none';
    if (!show) return;

    const est = engine.estimateTerritory();
    const total = Math.max(1, est.blackScore + est.whiteScore);
    const blackPct = Math.max(12, Math.min(88, Math.round((est.blackScore / total) * 100)));
    const diff = est.blackScore - est.whiteScore;

    if (manorLabelBlack) manorLabelBlack.textContent = `⚫ 黑棋庄园 ${est.blackScore}目`;
    if (manorLabelWhite) manorLabelWhite.textContent = `⚪ 白棋庄园 ${est.whiteScore}目`;
    if (manorScaleFillBlack) manorScaleFillBlack.style.width = `${blackPct}%`;
    if (manorLabelDiff) {
      if (diff > 0) manorLabelDiff.textContent = `🟢 黑棋领先 +${diff}目`;
      else if (diff < 0) manorLabelDiff.textContent = `🟠 白棋领先 +${Math.abs(diff)}目`;
      else manorLabelDiff.textContent = `⚖️ 势均力敌`;
    }
  }

  function renderMatchWeaponsBar() {
    if (!matchWeaponsBar) return;
    matchWeaponsBar.style.display = !isCaptureGameMode ? 'flex' : 'none';
    if (isCaptureGameMode) return;
    matchWeaponsBar.innerHTML = '';
    WEAPON_DEFINITIONS.forEach(w => {
      const unlocked = w.check();
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = `weapon-mini-pill ${unlocked ? 'unlocked' : ''}`;
      pill.textContent = `${w.icon} ${w.name}${unlocked ? '' : ' 🔒'}`;
      pill.title = unlocked ? w.desc : `未解锁：${w.unlockDesc}`;
      pill.onclick = () => {
        SoundEffects.playClick();
        petSpeech.textContent = unlocked
          ? `✨ 已装备法宝【${w.name}】：${w.desc}`
          : `🔒 法宝【${w.name}】尚未解锁：${w.unlockDesc}！`;
      };
      matchWeaponsBar.appendChild(pill);
    });

    if (btnTelescope) {
      const teleUnlocked = isWeaponUnlocked('telescope');
      btnTelescope.style.display = !isCaptureGameMode ? 'flex' : 'none';
      btnTelescope.disabled = !teleUnlocked || telescopeUsesLeft <= 0;
      if (telescopeUsesText) {
        telescopeUsesText.textContent = teleUnlocked ? `${telescopeUsesLeft}/2` : '待解锁';
      }
      btnTelescope.title = teleUnlocked ? '在棋盘上标出全盘最值钱的3个战略大场' : '集齐25枚勋章或通关31~40关任意5关即可解锁';
    }
  }

  // ====== 1. 高分辨率与响应式画布尺寸自适应（全面适配小尺寸 iPad Pro 横竖屏与分屏） ======
  function resizeCanvas() {
    const rect = boardWrapper.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = window.devicePixelRatio || 1;
    const computed = window.getComputedStyle(boardWrapper);
    const padX = (parseFloat(computed.paddingLeft) || 14) + (parseFloat(computed.paddingRight) || 14);
    const padY = (parseFloat(computed.paddingTop) || 14) + (parseFloat(computed.paddingBottom) || 14);
    const borderX = (parseFloat(computed.borderLeftWidth) || 0) + (parseFloat(computed.borderRightWidth) || 0);
    const borderY = (parseFloat(computed.borderTopWidth) || 0) + (parseFloat(computed.borderBottomWidth) || 0);
    const availW = rect.width - padX - borderX;
    const availH = rect.height - padY - borderY;
    const displaySize = Math.max(180, Math.floor(Math.min(availW, availH)));

    canvas.style.width = `${displaySize}px`;
    canvas.style.height = `${displaySize}px`;
    canvas.width = Math.floor(displaySize * dpr);
    canvas.height = Math.floor(displaySize * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    drawBoard();
  }

  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('orientationchange', () => {
    setTimeout(resizeCanvas, 120);
  });
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', resizeCanvas);
  }
  if (typeof ResizeObserver !== 'undefined' && boardWrapper) {
    const ro = new ResizeObserver(() => resizeCanvas());
    ro.observe(boardWrapper);
  }

  // ====== 2. 坐标转换与星位计算 ======
  function getBoardMetrics() {
    const rect = canvas.getBoundingClientRect();
    const size = engine.size;
    const boardDimension = Math.min(rect.width, rect.height) || 400;
    // 动态计算边距：保证边缘棋子（半径 0.44 格宽）外围拥有充裕呼吸间隙，5路/7路棋盘边缘绝不裁切
    const marginRatio = 0.6;
    const cellSize = boardDimension / (size - 1 + marginRatio * 2);
    const margin = (boardDimension - (size - 1) * cellSize) / 2;
    return { rect, margin, cellSize, size };
  }

  function gridToPixel(gx, gy) {
    const { margin, cellSize } = getBoardMetrics();
    return {
      px: margin + gx * cellSize,
      py: margin + gy * cellSize
    };
  }

  function pixelToGrid(px, py) {
    const { margin, cellSize, size } = getBoardMetrics();
    const gx = Math.round((px - margin) / cellSize);
    const gy = Math.round((py - margin) / cellSize);
    if (gx >= 0 && gx < size && gy >= 0 && gy < size) {
      // 允许一定的触控热区吸附
      const center = gridToPixel(gx, gy);
      const dist = Math.hypot(px - center.px, py - center.py);
      if (dist < cellSize * 0.65) {
        return { gx, gy };
      }
    }
    return null;
  }

  function getStarPoints(size) {
    if (size === 5) return [{ x: 2, y: 2 }];
    if (size === 7) return [{ x: 3, y: 3 }];
    if (size === 9) {
      return [
        { x: 2, y: 2 }, { x: 6, y: 2 },
        { x: 4, y: 4 },
        { x: 2, y: 6 }, { x: 6, y: 6 }
      ];
    }
    if (size === 13) {
      return [
        { x: 3, y: 3 }, { x: 9, y: 3 },
        { x: 6, y: 6 },
        { x: 3, y: 9 }, { x: 9, y: 9 }
      ];
    }
    if (size === 19) {
      return [
        { x: 3, y: 3 }, { x: 9, y: 3 }, { x: 15, y: 3 },
        { x: 3, y: 9 }, { x: 9, y: 9 }, { x: 15, y: 9 },
        { x: 3, y: 15 }, { x: 9, y: 15 }, { x: 15, y: 15 }
      ];
    }
    return [];
  }

  // ====== 3. 棋盘与棋子专业渲染引擎 ======
  function drawBoard() {
    const { rect, margin, cellSize, size } = getBoardMetrics();
    const w = rect.width;
    const h = rect.height;

    ctx.clearRect(0, 0, w, h);
    updateTurnIndicator();

    // 绘制半透明地盘势力雷达底层（仅在开关开启且有缓存时绘制，位于格线和棋子之下）
    if (isRadarEnabled && cachedInfluence) {
      drawInfluenceLayer(cachedInfluence, cellSize, margin, size);
    }

    // 棋盘格线
    ctx.strokeStyle = '#5a3d1b';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let i = 0; i < size; i++) {
      const p1 = gridToPixel(i, 0);
      const p2 = gridToPixel(i, size - 1);
      ctx.moveTo(p1.px, p1.py);
      ctx.lineTo(p2.px, p2.py);

      const p3 = gridToPixel(0, i);
      const p4 = gridToPixel(size - 1, i);
      ctx.moveTo(p3.px, p3.py);
      ctx.lineTo(p4.px, p4.py);
    }
    ctx.stroke();

    // 棋盘边缘行列数字坐标（1..size），方便对照答案中的“第X列、第Y行”
    ctx.save();
    ctx.fillStyle = 'rgba(90, 61, 27, 0.72)';
    ctx.font = `bold ${Math.max(10, Math.floor(margin * 0.36))}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const coordOffset = Math.max(12, margin * 0.54);
    for (let i = 0; i < size; i++) {
      const topPt = gridToPixel(i, 0);
      ctx.fillText(String(i + 1), topPt.px, topPt.py - coordOffset);
      const leftPt = gridToPixel(0, i);
      ctx.fillText(String(i + 1), leftPt.px - coordOffset, leftPt.py);
    }
    ctx.restore();

    // 星位（天元与星）
    const stars = getStarPoints(size);
    ctx.fillStyle = '#5a3d1b';
    for (const s of stars) {
      const pt = gridToPixel(s.x, s.y);
      ctx.beginPath();
      ctx.arc(pt.px, pt.py, Math.max(3.2, cellSize * 0.09), 0, Math.PI * 2);
      ctx.fill();
    }

    // 绘制棋子
    const stoneRadius = cellSize * 0.44;
    const groups = engine.getAllGroups();
    const libertyMap = new Map();
    for (const g of groups) {
      for (const s of g.stones) {
        libertyMap.set(`${s.x},${s.y}`, g.libertyCount);
      }
    }

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const color = engine.board[y][x];
        if (color !== EMPTY) {
          const pt = gridToPixel(x, y);
          drawStone(pt.px, pt.py, stoneRadius, color);

          // 显示儿童气数或打吃危险提醒
          if (showLiberties) {
            const libs = libertyMap.get(`${x},${y}`) || 0;
            drawLibertyBadge(pt.px, pt.py, stoneRadius, libs);
          }
        }
      }
    }

    // 最后一手落子红点/光圈标记
    if (engine.lastMove && !engine.lastMove.pass) {
      const pt = gridToPixel(engine.lastMove.x, engine.lastMove.y);
      ctx.beginPath();
      ctx.arc(pt.px, pt.py, stoneRadius * 0.28, 0, Math.PI * 2);
      ctx.fillStyle = engine.lastMove.color === BLACK ? '#ff4757' : '#2ed573';
      ctx.fill();
    }

    // 闯关模式下的特殊标记（课前教学图解标注、已点击认出的气、提示点等）
    if (currentMode === 'academy') {
      const puzzle = PUZZLE_LEVELS[currentPuzzleIndex];
      if (academySubMode === 'teach' && puzzle.teachingSteps && puzzle.teachingSteps[currentTeachStepIndex]) {
        drawTeachingStepOverlay(puzzle.teachingSteps[currentTeachStepIndex], stoneRadius, cellSize);
      } else if (puzzle.type === 'identify_liberties' || puzzle.type === 'identify_suicide') {
        for (const ptStr of puzzleIdentifiedPoints) {
          const [ix, iy] = ptStr.split(',').map(Number);
          const p = gridToPixel(ix, iy);
          ctx.beginPath();
          ctx.arc(p.px, p.py, stoneRadius * 0.55, 0, Math.PI * 2);
          ctx.fillStyle = puzzle.type === 'identify_suicide'
            ? 'rgba(255, 71, 87, 0.85)'
            : 'rgba(46, 213, 115, 0.85)';
          ctx.fill();
          ctx.strokeStyle = '#fff';
          ctx.lineWidth = 2.5;
          ctx.stroke();

          ctx.fillStyle = '#fff';
          ctx.font = `bold ${Math.max(13, Math.floor(stoneRadius * 0.65))}px sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(puzzle.type === 'identify_suicide' ? '禁' : '✓', p.px, p.py);
        }
      } else if (puzzle.id === 9 && isAnimatingFollowUp) {
        // 第9关两眼活棋完成后，高亮标出新分出来的左右两只真眼
        drawTeachingStepOverlay({
          markers: [
            { x: 2, y: 3, text: '真眼', style: 'good' },
            { x: 4, y: 3, text: '真眼', style: 'good' }
          ]
        }, stoneRadius, cellSize);
      }

      // 如果开启了“显示本题答案”，在棋盘上高亮标出标准答案坐标与后续变化序号
      if (showPuzzleAnswer && !isAnimatingFollowUp) {
        drawPuzzleAnswerOverlay(puzzle, stoneRadius, cellSize);
      }

      // 二选一宏观抉择题：绘制 A / B 闪烁呼吸徽章
      if (puzzle.type === 'choice_comparison' && Array.isArray(puzzle.choices) && !isAnimatingFollowUp) {
        drawChoiceComparisonBadges(puzzle.choices, stoneRadius, cellSize);
      }
    }

    // 触控悬浮半透明棋子预落子投影（仅在练习或对战且未锁定时显示）
    if (
      !isAnimatingFollowUp &&
      !(currentMode === 'academy' && academySubMode === 'teach') &&
      hoverGridCoord &&
      engine.board[hoverGridCoord.gy][hoverGridCoord.gx] === EMPTY
    ) {
      const pt = gridToPixel(hoverGridCoord.gx, hoverGridCoord.gy);
      ctx.save();
      ctx.globalAlpha = 0.55;
      drawStone(pt.px, pt.py, stoneRadius, engine.turn);
      ctx.restore();
    }

    // 熊猫导师锦囊妙计专属金色光圈与灯泡指引（与触控悬浮完全独立，不冲突）
    if (hintCoord && engine.board[hintCoord.gy][hintCoord.gx] === EMPTY) {
      const pt = gridToPixel(hintCoord.gx, hintCoord.gy);
      ctx.save();
      ctx.beginPath();
      ctx.arc(pt.px, pt.py, stoneRadius * 0.95, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffd700';
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.fillStyle = 'rgba(255, 215, 0, 0.35)';
      ctx.fill();

      ctx.font = `bold ${Math.max(14, Math.floor(cellSize * 0.42))}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('💡', pt.px, pt.py);
      ctx.restore();
    }

    // 局后复盘高亮标记（妙手翠绿星光 / 失误红圈 + 金色推荐点）
    if (isReviewMode && reviewHighlight) {
      ctx.save();
      if (reviewHighlight.type === 'best') {
        const pt = gridToPixel(reviewHighlight.x, reviewHighlight.y);
        ctx.beginPath();
        ctx.arc(pt.px, pt.py, stoneRadius * 1.1, 0, Math.PI * 2);
        ctx.strokeStyle = '#2ed573';
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.font = `bold ${Math.max(13, Math.floor(cellSize * 0.38))}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🌟', pt.px + stoneRadius * 0.7, pt.py - stoneRadius * 0.7);
      } else if (reviewHighlight.type === 'mistake') {
        const ptBad = gridToPixel(reviewHighlight.x, reviewHighlight.y);
        ctx.beginPath();
        ctx.arc(ptBad.px, ptBad.py, stoneRadius * 1.05, 0, Math.PI * 2);
        ctx.strokeStyle = '#ff4757';
        ctx.lineWidth = 4;
        ctx.stroke();
        if (typeof reviewHighlight.betterX === 'number') {
          const ptGood = gridToPixel(reviewHighlight.betterX, reviewHighlight.betterY);
          // 柔和金色虚线指引：从失误手指向推荐最佳选点
          ctx.beginPath();
          ctx.setLineDash([6, 5]);
          ctx.moveTo(ptBad.px, ptBad.py);
          ctx.lineTo(ptGood.px, ptGood.py);
          ctx.strokeStyle = 'rgba(255, 165, 2, 0.85)';
          ctx.lineWidth = 2.5;
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.beginPath();
          ctx.arc(ptGood.px, ptGood.py, stoneRadius * 0.92, 0, Math.PI * 2);
          ctx.strokeStyle = '#ffa502';
          ctx.lineWidth = 4;
          ctx.stroke();
          ctx.fillStyle = 'rgba(255, 165, 2, 0.3)';
          ctx.fill();
          ctx.font = `bold ${Math.max(13, Math.floor(cellSize * 0.36))}px sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('💡', ptGood.px, ptGood.py);
        }
      } else if (reviewHighlight.type === 'turning') {
        const pt = gridToPixel(reviewHighlight.x, reviewHighlight.y);
        ctx.beginPath();
        ctx.arc(pt.px, pt.py, stoneRadius * 1.15, 0, Math.PI * 2);
        ctx.strokeStyle = '#0984e3';
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.font = `bold ${Math.max(13, Math.floor(cellSize * 0.38))}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🎢', pt.px + stoneRadius * 0.72, pt.py - stoneRadius * 0.72);
      } else if (reviewHighlight.type === 'magic_try') {
        // 刚才落子位置：柔和半透明脚印（不红圈批评）
        const ptOrig = gridToPixel(reviewHighlight.x, reviewHighlight.y);
        ctx.beginPath();
        ctx.arc(ptOrig.px, ptOrig.py, stoneRadius * 0.86, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(116, 125, 140, 0.22)';
        ctx.fill();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = 'rgba(87, 96, 111, 0.7)';
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.font = `bold ${Math.max(14, Math.floor(cellSize * 0.42))}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('👣', ptOrig.px, ptOrig.py);

        // 第 1 次未猜中时：亮起暖金色闪光魔法引导圈
        if (reviewHighlight.showHintRing && typeof reviewHighlight.betterX === 'number') {
          const ptHint = gridToPixel(reviewHighlight.betterX, reviewHighlight.betterY);
          ctx.beginPath();
          ctx.arc(ptHint.px, ptHint.py, stoneRadius * 1.08, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 195, 18, 0.28)';
          ctx.fill();
          ctx.strokeStyle = '#ffa502';
          ctx.lineWidth = 4;
          ctx.stroke();
          ctx.font = `bold ${Math.max(15, Math.floor(cellSize * 0.44))}px sans-serif`;
          ctx.fillText('✨', ptHint.px, ptHint.py);
        }
      } else if (reviewHighlight.type === 'magic_solved') {
        const ptOrig = gridToPixel(reviewHighlight.x, reviewHighlight.y);
        const ptGood = gridToPixel(reviewHighlight.betterX, reviewHighlight.betterY);
        ctx.beginPath();
        ctx.setLineDash([6, 5]);
        ctx.moveTo(ptOrig.px, ptOrig.py);
        ctx.lineTo(ptGood.px, ptGood.py);
        ctx.strokeStyle = 'rgba(46, 213, 115, 0.85)';
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.beginPath();
        ctx.arc(ptOrig.px, ptOrig.py, stoneRadius * 0.72, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(116, 125, 140, 0.18)';
        ctx.fill();
        ctx.font = `bold ${Math.max(12, Math.floor(cellSize * 0.34))}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('👣', ptOrig.px, ptOrig.py);

        ctx.beginPath();
        ctx.arc(ptGood.px, ptGood.py, stoneRadius * 1.12, 0, Math.PI * 2);
        ctx.strokeStyle = '#2ed573';
        ctx.lineWidth = 4.5;
        ctx.stroke();
        ctx.font = `bold ${Math.max(15, Math.floor(cellSize * 0.42))}px sans-serif`;
        ctx.fillText('🪄', ptGood.px + stoneRadius * 0.72, ptGood.py - stoneRadius * 0.72);
      }
      ctx.restore();
    }

    // 🔭 大场望远镜：全盘最值钱 3 大战略热区标记
    if (currentMode === 'match' && !isReviewMode && Array.isArray(telescopeHotspots) && telescopeHotspots.length > 0) {
      ctx.save();
      telescopeHotspots.forEach((spot, idx) => {
        if (engine.board[spot.y][spot.x] !== EMPTY) return;
        const pt = gridToPixel(spot.x, spot.y);
        ctx.beginPath();
        ctx.arc(pt.px, pt.py, stoneRadius * 0.92, 0, Math.PI * 2);
        ctx.fillStyle = idx === 0 ? 'rgba(108, 92, 231, 0.32)' : 'rgba(9, 132, 227, 0.24)';
        ctx.fill();
        ctx.strokeStyle = idx === 0 ? '#6c5ce7' : '#0984e3';
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.font = `bold ${Math.max(10, Math.floor(cellSize * 0.26))}px sans-serif`;
        ctx.fillStyle = '#2d3436';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(spot.tag, pt.px, pt.py);
      });
      ctx.restore();
    }

    // 🏰 筑城金印：扩地 ≥ 4 目金色筑城光环
    if (expandRingCoord && currentMode === 'match') {
      const pt = gridToPixel(expandRingCoord.gx, expandRingCoord.gy);
      ctx.save();
      ctx.beginPath();
      ctx.arc(pt.px, pt.py, stoneRadius * 1.25, 0, Math.PI * 2);
      ctx.strokeStyle = '#f39c12';
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.font = `bold ${Math.max(13, Math.floor(cellSize * 0.38))}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('🏰', pt.px + stoneRadius * 0.72, pt.py - stoneRadius * 0.72);
      ctx.restore();
    }
  }

  // 绘制半透明地盘势力雷达（黑方翠绿，白方暖橙，直观呈现庄园版图）
  function drawInfluenceLayer(cachedInf, cellSize, margin, size) {
    if (!cachedInf || !cachedInf.influence) return;
    const inf = cachedInf.influence;
    ctx.save();
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const val = inf[y][x];
        if (Math.abs(val) < 0.15) continue;
        const pt = gridToPixel(x, y);
        const alpha = Math.min(0.36, Math.abs(val) * 0.38);
        ctx.fillStyle = val > 0
          ? `rgba(46, 213, 115, ${alpha.toFixed(3)})`
          : `rgba(255, 165, 2, ${alpha.toFixed(3)})`;
        const r = cellSize * 0.45;
        ctx.beginPath();
        ctx.arc(pt.px, pt.py, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  // 绘制二选一宏观抉择题的 A / B 闪烁呼吸徽章
  function drawChoiceComparisonBadges(choices, stoneRadius, cellSize) {
    ctx.save();
    choices.forEach(c => {
      const pt = gridToPixel(c.x, c.y);
      const isBest = !!c.isBest;

      // 闪烁光晕外圈
      ctx.beginPath();
      ctx.arc(pt.px, pt.py, stoneRadius * 0.92, 0, Math.PI * 2);
      ctx.strokeStyle = isBest ? '#2ed573' : '#ffa502';
      ctx.lineWidth = 3.5;
      ctx.stroke();

      // 内层徽章底色
      ctx.beginPath();
      ctx.arc(pt.px, pt.py, stoneRadius * 0.68, 0, Math.PI * 2);
      ctx.fillStyle = isBest ? '#2ed573' : '#ffa502';
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // 字母 A / B
      ctx.fillStyle = '#ffffff';
      ctx.font = `bold ${Math.max(14, Math.floor(stoneRadius * 0.72))}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(c.label, pt.px, pt.py);

      // 下方说明胶囊条
      const pillY = pt.py + stoneRadius * 0.98;
      ctx.font = `bold ${Math.max(11, Math.floor(cellSize * 0.22))}px sans-serif`;
      const txt = `${c.label}: ${c.name}`;
      const txtWidth = ctx.measureText(txt).width;
      const padX = 8;
      const pillH = 20;

      ctx.fillStyle = 'rgba(47, 53, 66, 0.92)';
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(pt.px - txtWidth / 2 - padX, pillY, txtWidth + padX * 2, pillH, 10);
      } else {
        ctx.rect(pt.px - txtWidth / 2 - padX, pillY, txtWidth + padX * 2, pillH);
      }
      ctx.fill();

      ctx.fillStyle = isBest ? '#2ed573' : '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(txt, pt.px, pillY + pillH / 2);
    });
    ctx.restore();
  }

  // 绘制课前教学步骤的可视化辅助图层（呼吸连线、方向箭头、正误与要点角标）
  function drawTeachingStepOverlay(step, stoneRadius, cellSize) {
    ctx.save();

    // 1. 呼吸通道高亮连线
    if (Array.isArray(step.lines)) {
      for (const ln of step.lines) {
        const p1 = gridToPixel(ln.x1, ln.y1);
        const p2 = gridToPixel(ln.x2, ln.y2);
        ctx.beginPath();
        ctx.moveTo(p1.px, p1.py);
        ctx.lineTo(p2.px, p2.py);
        ctx.strokeStyle = ln.color || '#2ed573';
        ctx.lineWidth = Math.max(5, cellSize * 0.12);
        ctx.lineCap = 'round';
        ctx.stroke();
      }
    }

    // 2. 逃生/追击方向引导箭头
    if (Array.isArray(step.arrows)) {
      for (const ar of step.arrows) {
        const p1 = gridToPixel(ar.fromX, ar.fromY);
        const p2 = gridToPixel(ar.toX, ar.toY);
        const angle = Math.atan2(p2.py - p1.py, p2.px - p1.px);
        const headLen = Math.max(10, stoneRadius * 0.55);

        ctx.beginPath();
        ctx.moveTo(p1.px, p1.py);
        ctx.lineTo(p2.px, p2.py);
        ctx.strokeStyle = ar.color || '#2ed573';
        ctx.lineWidth = Math.max(4, cellSize * 0.1);
        ctx.lineCap = 'round';
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(p2.px, p2.py);
        ctx.lineTo(p2.px - headLen * Math.cos(angle - Math.PI / 6), p2.py - headLen * Math.sin(angle - Math.PI / 6));
        ctx.lineTo(p2.px - headLen * Math.cos(angle + Math.PI / 6), p2.py - headLen * Math.sin(angle + Math.PI / 6));
        ctx.closePath();
        ctx.fillStyle = ar.color || '#2ed573';
        ctx.fill();
      }
    }

    // 3. 交叉点教学圆章标注（①②③④、✓、✗、门柱、真眼等）
    if (Array.isArray(step.markers)) {
      const stylePalette = {
        good: { bg: 'rgba(46, 213, 115, 0.92)', border: '#ffffff' },
        bad: { bg: 'rgba(255, 71, 87, 0.92)', border: '#ffffff' },
        warn: { bg: 'rgba(255, 165, 2, 0.92)', border: '#ffffff' },
        info: { bg: 'rgba(30, 144, 255, 0.92)', border: '#ffffff' }
      };

      for (const mk of step.markers) {
        const pt = gridToPixel(mk.x, mk.y);
        const pal = stylePalette[mk.style] || stylePalette.info;
        const hasStone = engine.inBounds(mk.x, mk.y) && engine.board[mk.y][mk.x] !== EMPTY;
        // 如果该位置已有棋子，则把标签画在棋子正下方或中心胶囊上，避免遮挡整颗棋子
        const isLongText = String(mk.text).length >= 2;
        const badgeR = isLongText ? stoneRadius * 0.68 : stoneRadius * 0.54;

        ctx.beginPath();
        ctx.arc(pt.px, pt.py, badgeR, 0, Math.PI * 2);
        ctx.fillStyle = pal.bg;
        ctx.fill();
        ctx.strokeStyle = pal.border;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        const fontSize = isLongText
          ? Math.max(11, Math.floor(stoneRadius * 0.48))
          : Math.max(14, Math.floor(stoneRadius * 0.68));
        ctx.fillStyle = '#ffffff';
        ctx.font = `bold ${fontSize}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(mk.text, pt.px, pt.py + (hasStone ? 0 : 0.5));
      }
    }

    ctx.restore();
  }

  // 绘制试题标准答案棋盘可视化指引（金色星标、正解落点预览与后续连招序号）
  function drawPuzzleAnswerOverlay(puzzle, stoneRadius, cellSize) {
    if (!puzzle) return;
    ctx.save();

    if (puzzle.type === 'identify_liberties' || puzzle.type === 'identify_suicide' || puzzle.type === 'identify_false_eye') {
      const pts = puzzle.targetPoints || [];
      pts.forEach((ptCoord, idx) => {
        const key = `${ptCoord.x},${ptCoord.y}`;
        if (puzzleIdentifiedPoints.has(key)) return; // 已经点对的不重复遮挡
        const pt = gridToPixel(ptCoord.x, ptCoord.y);

        // 外层金色呼吸光环
        ctx.beginPath();
        ctx.arc(pt.px, pt.py, stoneRadius * 0.78, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 215, 0, 0.28)';
        ctx.fill();
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 3;
        ctx.stroke();

        // 中心答案角标
        ctx.beginPath();
        ctx.arc(pt.px, pt.py, stoneRadius * 0.54, 0, Math.PI * 2);
        ctx.fillStyle = puzzle.type === 'identify_suicide'
          ? 'rgba(239, 68, 68, 0.94)'
          : (puzzle.type === 'identify_false_eye' ? 'rgba(234, 88, 12, 0.95)' : 'rgba(245, 158, 11, 0.95)');
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();

        let label = pts.length > 1 ? `★${idx + 1}` : '★正解';
        if (puzzle.type === 'identify_suicide') label = '★禁';
        if (puzzle.type === 'identify_false_eye') label = '★假眼';

        ctx.fillStyle = '#ffffff';
        ctx.font = `bold ${Math.max(11, Math.floor(stoneRadius * 0.48))}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, pt.px, pt.py);
      });
    } else if (puzzle.type === 'play_move') {
      const moves = puzzle.validMoves || [];
      moves.forEach((mv, idx) => {
        const pt = gridToPixel(mv.x, mv.y);

        // 半透明正解黑子预览
        if (engine.inBounds(mv.x, mv.y) && engine.board[mv.y][mv.x] === EMPTY) {
          ctx.save();
          ctx.globalAlpha = 0.45;
          drawStone(pt.px, pt.py, stoneRadius, puzzle.playerColor || BLACK);
          ctx.restore();
        }

        // 外圈金色光环
        ctx.beginPath();
        ctx.arc(pt.px, pt.py, stoneRadius * 0.92, 0, Math.PI * 2);
        ctx.strokeStyle = '#ffd700';
        ctx.lineWidth = 3.5;
        ctx.stroke();

        // 正解星标胶囊
        ctx.beginPath();
        ctx.arc(pt.px, pt.py, stoneRadius * 0.58, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(245, 158, 11, 0.95)';
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();

        const label = moves.length > 1 ? `★${idx + 1}` : '★正解';
        ctx.fillStyle = '#ffffff';
        ctx.font = `bold ${Math.max(11, Math.floor(stoneRadius * 0.46))}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, pt.px, pt.py);
      });

      // 若有后续连招演示（如第10关扭羊头征子），标出后续步骤序号 ②③④...
      if (Array.isArray(puzzle.followUpSequence) && puzzle.followUpSequence.length > 0) {
        puzzle.followUpSequence.forEach((step, idx) => {
          const pt = gridToPixel(step.x, step.y);
          const stepNum = idx + 2; // 第一手是①，后续从2开始
          ctx.beginPath();
          ctx.arc(pt.px, pt.py, stoneRadius * 0.44, 0, Math.PI * 2);
          ctx.fillStyle = step.color === BLACK
            ? 'rgba(30, 39, 46, 0.88)'
            : 'rgba(255, 255, 255, 0.92)';
          ctx.fill();
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.fillStyle = step.color === BLACK ? '#ffd700' : '#d97706';
          ctx.font = `bold ${Math.max(11, Math.floor(stoneRadius * 0.48))}px sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(String(stepNum), pt.px, pt.py);
        });
      }
    }

    ctx.restore();
  }

  // 绘制具备 3D 拟真质感的黑白棋子
  function drawStone(px, py, r, color) {
    ctx.save();

    // 立体阴影
    ctx.beginPath();
    ctx.arc(px + 2, py + 3, r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
    ctx.fill();

    // 棋子本体
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);

    if (color === BLACK) {
      const grad = ctx.createRadialGradient(px - r * 0.3, py - r * 0.3, r * 0.1, px, py, r);
      grad.addColorStop(0, '#596275');
      grad.addColorStop(0.3, '#303952');
      grad.addColorStop(1, '#1e272e');
      ctx.fillStyle = grad;
      ctx.fill();
    } else {
      const grad = ctx.createRadialGradient(px - r * 0.3, py - r * 0.3, r * 0.1, px, py, r);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.85, '#eef1f6');
      grad.addColorStop(1, '#ced6e0');
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = '#a4b0be';
      ctx.stroke();
    }

    ctx.restore();
  }

  // 绘制气数角标
  function drawLibertyBadge(px, py, r, count) {
    ctx.save();
    let badgeColor = '#2ed573'; // 3气及以上：安全绿
    if (count === 1) {
      badgeColor = '#ff4757'; // 1口气：打吃高危红
    } else if (count === 2) {
      badgeColor = '#ffa502'; // 2口气：提醒黄
    }

    const badgeR = Math.max(9, r * 0.38);
    ctx.beginPath();
    ctx.arc(px + r * 0.5, py - r * 0.5, badgeR, 0, Math.PI * 2);
    ctx.fillStyle = badgeColor;
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#fff';
    ctx.font = `bold ${Math.floor(badgeR * 1.3)}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(count === 1 ? '!' : count, px + r * 0.5, py - r * 0.5);

    ctx.restore();
  }

  // ====== 4. 触控与手势事件管理 (带放大悬浮准星) ======
  function handlePointerMove(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom) {
      const px = clientX - rect.left;
      const py = clientY - rect.top;
      const grid = pixelToGrid(px, py);

      if (grid) {
        const changed = !hoverGridCoord || hoverGridCoord.gx !== grid.gx || hoverGridCoord.gy !== grid.gy;
        hoverGridCoord = grid;
        const pt = gridToPixel(grid.gx, grid.gy);

        const canvasRect = canvas.getBoundingClientRect();
        const wrapperRect = boardWrapper.getBoundingClientRect();
        const offsetX = canvasRect.left - wrapperRect.left;
        const offsetY = canvasRect.top - wrapperRect.top;

        // 触控移动时显示略微偏上的放大准星，避免手指挡住落子点
        if (e.pointerType === 'touch' || touchActive) {
          touchLoupe.style.display = 'block';
          touchLoupe.style.left = `${offsetX + pt.px}px`;
          touchLoupe.style.top = `${offsetY + pt.py - 35}px`;
        }
        if (changed) {
          drawBoard();
        }
      } else if (hoverGridCoord !== null) {
        hoverGridCoord = null;
        touchLoupe.style.display = 'none';
        drawBoard();
      }
    } else {
      if (hoverGridCoord !== null || touchLoupe.style.display !== 'none') {
        hoverGridCoord = null;
        touchLoupe.style.display = 'none';
        drawBoard();
      }
    }
  }

  function handlePointerDown(e) {
    if (isAITurn) return;
    touchActive = true;
    handlePointerMove(e);
  }

  function handlePointerUp(e) {
    touchActive = false;
    touchLoupe.style.display = 'none';

    if (isAITurn) return;
    if (hoverGridCoord) {
      executePlayerAction(hoverGridCoord.gx, hoverGridCoord.gy);
      hoverGridCoord = null;
    }
  }

  canvas.addEventListener('pointerdown', handlePointerDown);
  window.addEventListener('pointermove', handlePointerMove);
  window.addEventListener('pointerup', handlePointerUp);
  window.addEventListener('pointercancel', () => {
    touchActive = false;
    touchLoupe.style.display = 'none';
    hoverGridCoord = null;
    drawBoard();
  });

  // 防滑拦截：在 iOS Safari / iPad 拖动棋盘及木框时阻止默认滚动与弹性回弹（保留 touchstart 正常响应点击与手势）
  if (boardWrapper && typeof boardWrapper.addEventListener === 'function') {
    boardWrapper.addEventListener('touchmove', (e) => {
      if (e && typeof e.preventDefault === 'function') e.preventDefault();
    }, { passive: false });
  }

  // ====== 5. 业务落子与闯关判定 ======
  function executePlayerAction(gx, gy) {
    if (isReviewMode) {
      if (reviewTryState && reviewTryState.active && !reviewTryState.solved) {
        handleReviewMagicAttempt(gx, gy);
      }
      return;
    }
    clearHint();
    if (currentMode === 'academy') {
      handlePuzzleMove(gx, gy);
    } else {
      handleMatchMove(gx, gy);
    }
  }

  // 判断某个坐标是否是盘面任意一颗棋子的斜角紧邻点（用于第1/2关针对性提醒“斜角不算气”）
  function isDiagonalNeighborOfAnyStone(gx, gy) {
    const diagDirs = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
    for (const [dx, dy] of diagDirs) {
      const nx = gx + dx;
      const ny = gy + dy;
      if (engine.inBounds(nx, ny) && engine.board[ny][nx] !== EMPTY) {
        return true;
      }
    }
    return false;
  }

  // 播放过关后的棋盘动态后续演示（如门吃、抱吃、扭羊头连续追击，或短暂展示提子/做眼效果后再弹窗）
  function playPuzzleFollowUpAndComplete(puzzle) {
    isAnimatingFollowUp = true;
    const seq = Array.isArray(puzzle.followUpSequence) ? puzzle.followUpSequence : [];

    if (seq.length === 0) {
      petSpeech.textContent = puzzle.successMsg;
      const t = setTimeout(() => {
        isAnimatingFollowUp = false;
        onPuzzleComplete(puzzle);
      }, 750);
      followUpTimers.push(t);
      return;
    }

    seq.forEach((step, idx) => {
      const t = setTimeout(() => {
        const res = engine.play(step.x, step.y, step.color);
        if (res.success) {
          if (res.captures && res.captures.length > 0) {
            SoundEffects.playCapture();
          } else {
            SoundEffects.playStone();
          }
        }
        if (step.speech) {
          petSpeech.textContent = step.speech;
        }
        drawBoard();
      }, (idx + 1) * 580);
      followUpTimers.push(t);
    });

    const finalTimer = setTimeout(() => {
      isAnimatingFollowUp = false;
      onPuzzleComplete(puzzle);
    }, (seq.length + 1) * 580 + 350);
    followUpTimers.push(finalTimer);
  }

  // 闯关模式点击处理
  function handlePuzzleMove(gx, gy) {
    if (isAnimatingFollowUp) return;
    const puzzle = PUZZLE_LEVELS[currentPuzzleIndex];

    // 如果当前处于【课前教学演示】阶段，点击棋盘自动推进下一步教学或进入练习
    if (academySubMode === 'teach') {
      const steps = puzzle.teachingSteps || [];
      SoundEffects.playClick();
      if (currentTeachStepIndex < steps.length - 1) {
        startTeachingPhase(currentTeachStepIndex + 1);
      } else {
        startPracticePhase();
      }
      return;
    }

    // 类型 A0: 二选一宏观抉择题（大场 vs 蝇头小利，第31/32/33/35/36关等）
    if (puzzle.type === 'choice_comparison') {
      const clickedChoice = puzzle.choices && puzzle.choices.find(c => c.x === gx && c.y === gy);
      if (!clickedChoice) {
        SoundEffects.playGentleError();
        petSpeech.textContent = "请直接点击棋盘上发光的 A 或 B 徽章做大局决定哦！";
        if (VoiceNarrator.isEnabled()) {
          VoiceNarrator.speakError('choice_badge', petSpeech.textContent);
        }
        return;
      }

      if (!clickedChoice.isBest) {
        SoundEffects.playGentleError();
        recordPuzzleMistake(puzzle.id);
        const bestChoice = puzzle.choices.find(c => c.isBest);
        petSpeech.textContent = `哎呀！选择 ${clickedChoice.label}【${clickedChoice.name}】只得 ${clickedChoice.value} 目小利；而选择 ${bestChoice.label}【${bestChoice.name}】足足能圈出 ${bestChoice.value} 目大庄园！快试试点 ${bestChoice.label} 吧！`;
        if (VoiceNarrator.isEnabled()) {
          VoiceNarrator.speakWrong(puzzle.id, petSpeech.textContent);
        }
        return;
      }

      // 选中最佳大场！
      const res = engine.play(clickedChoice.x, clickedChoice.y, puzzle.playerColor);
      if (res.success) {
        SoundEffects.playStone();
        updateCachedInfluence();
        drawBoard();
        playPuzzleFollowUpAndComplete(puzzle);
      }
      return;
    }

    // 类型 A0b: 局势判断小裁判（第51关）
    if (puzzle.type === 'situation_judge') {
      SoundEffects.playGentleError();
      petSpeech.textContent = "这一关当小裁判哦！请直接点击上方【⚫ 黑棋庄园领先】或【⚪ 白棋庄园领先】按钮！";
      return;
    }

    // 类型 A1: 识别棋子的气（第1关、第2关）
    if (puzzle.type === 'identify_liberties') {
      const key = `${gx},${gy}`;
      const isTarget = puzzle.targetPoints.some(p => p.x === gx && p.y === gy);

      if (isTarget) {
        if (puzzleIdentifiedPoints.has(key)) {
          petSpeech.textContent = "这口气已经找出来标上小绿勾 ✓ 啦！快找找剩下的气吧~";
          return;
        }
        puzzleIdentifiedPoints.add(key);
        SoundEffects.playStone();
        drawBoard();

        // 检查是否全部找齐
        if (puzzleIdentifiedPoints.size === puzzle.targetPoints.length) {
          playPuzzleFollowUpAndComplete(puzzle);
        } else {
          const remain = puzzle.targetPoints.length - puzzleIdentifiedPoints.size;
          petSpeech.textContent = `找对啦！已找到 ${puzzleIdentifiedPoints.size} 口气，还有 ${remain} 口气，继续加油！`;
        }
      } else {
        SoundEffects.playGentleError();
        if (engine.board[gy][gx] !== EMPTY) {
          petSpeech.textContent = "这是棋子自己哦！【气】是跟棋子上下左右紧挨着的空交叉点，请点它身边的空位吧~";
        } else if (isDiagonalNeighborOfAnyStone(gx, gy)) {
          petSpeech.textContent = "注意哦！斜着的角没有横竖线直接相连，不算【气】！请点上下左右十字相连的交叉点~";
        } else {
          petSpeech.textContent = "唔~ 这个点不是它的气哦，仔细看跟它上下左右直接连着的十字线！";
        }
        if (VoiceNarrator.isEnabled()) {
          VoiceNarrator.speakError('liberty', petSpeech.textContent);
        }
      }
      return;
    }

    // 类型 A2: 识别禁着点（第6关）
    if (puzzle.type === 'identify_suicide') {
      const key = `${gx},${gy}`;
      const isTarget = puzzle.targetPoints.some(p => p.x === gx && p.y === gy);

      if (isTarget) {
        puzzleIdentifiedPoints.add(key);
        SoundEffects.playStone();
        drawBoard();

        if (puzzleIdentifiedPoints.size === puzzle.targetPoints.length) {
          playPuzzleFollowUpAndComplete(puzzle);
        }
      } else {
        SoundEffects.playGentleError();
        if (engine.board[gy][gx] !== EMPTY) {
          petSpeech.textContent = "这是白棋的棋子哦！请找一找被白棋四面围住、黑棋不能下的空交叉点（禁着点）~";
        } else {
          petSpeech.textContent = "这里黑棋落子后还有气，是可以安全下子的地方哦！请找一找被四颗白棋堵在正中间、0口气的【禁着点】吧~";
        }
        if (VoiceNarrator.isEnabled()) {
          VoiceNarrator.speakError('suicide', petSpeech.textContent);
        }
      }
      return;
    }

    // 类型 A3: 识别假眼（第16关）
    if (puzzle.type === 'identify_false_eye') {
      const key = `${gx},${gy}`;
      const isTarget = puzzle.targetPoints.some(p => p.x === gx && p.y === gy);

      if (isTarget) {
        puzzleIdentifiedPoints.add(key);
        SoundEffects.playStone();
        drawBoard();

        if (puzzleIdentifiedPoints.size === puzzle.targetPoints.length) {
          playPuzzleFollowUpAndComplete(puzzle);
        }
      } else {
        SoundEffects.playGentleError();
        if (gx === 0 && gy === 0) {
          petSpeech.textContent = "这是真正的真眼哦！它的斜角有白棋紧紧保护着，对手永远破不掉。快找找看哪一只是缺少斜角保护的【假眼】吧！";
        } else if (engine.board[gy][gx] !== EMPTY) {
          petSpeech.textContent = "这是棋子自己哦！请找找看被白棋围在中间、但斜角被黑棋占领的【假眼】空位吧~";
        } else {
          petSpeech.textContent = "这里不是眼位哦！眼位是被白棋包围的空位，请找找看哪只眼是缺少斜角保护的【假眼】吧！";
        }
        if (VoiceNarrator.isEnabled()) {
          VoiceNarrator.speakError('false_eye', petSpeech.textContent);
        }
      }
      return;
    }

    // 类型 B: 实战落子（打吃、提子、逃跑、门吃、抱吃、两眼做活、扭羊头等）
    if (puzzle.type === 'play_move') {
      if (engine.board[gy][gx] !== EMPTY) {
        SoundEffects.playGentleError();
        petSpeech.textContent = "这里已经有棋子啦，请下在空的交叉点上哦！";
        if (VoiceNarrator.isEnabled()) {
          VoiceNarrator.speakError('occupied', petSpeech.textContent);
        }
        return;
      }

      const isCorrect = puzzle.validMoves.some(m => m.x === gx && m.y === gy);
      if (isCorrect) {
        const res = engine.play(gx, gy, puzzle.playerColor);
        if (res.success) {
          if (res.captures.length > 0) {
            SoundEffects.playCapture();
          } else {
            SoundEffects.playStone();
          }
          drawBoard();
          playPuzzleFollowUpAndComplete(puzzle);
        }
      } else {
        SoundEffects.playGentleError();
        recordPuzzleMistake(puzzle.id);
        const coordKey = `${gx},${gy}`;
        const customHint = puzzle.wrongMoveHints && puzzle.wrongMoveHints[coordKey];
        if (customHint) {
          petSpeech.textContent = customHint;
          if (VoiceNarrator.isEnabled()) {
            VoiceNarrator.speakWrong(puzzle.id, customHint);
          }
        } else {
          const test = engine.testMove(gx, gy, puzzle.playerColor);
          if (!test.valid) {
            petSpeech.textContent = `这里不能下哦：${test.reason}`;
            if (VoiceNarrator.isEnabled()) {
              VoiceNarrator.speakError('suicide', petSpeech.textContent);
            }
          } else {
            petSpeech.textContent = "这一步没有达到最佳效果呢，可以点【📖 看原理图解】复习一下技巧哦！";
            if (VoiceNarrator.isEnabled()) {
              VoiceNarrator.speakWrong(puzzle.id, petSpeech.textContent);
            }
          }
        }
      }
      return;
    }

    // 类型 C: 多手连环互动题（第41~50关，走对一手后电脑真实应一手，继续应对直至过关）
    if (puzzle.type === 'multi_step' && Array.isArray(puzzle.steps)) {
      if (engine.board[gy][gx] !== EMPTY) {
        SoundEffects.playGentleError();
        petSpeech.textContent = "这里已经有棋子啦，请下在空的交叉点上哦！";
        if (VoiceNarrator.isEnabled()) {
          VoiceNarrator.speakError('occupied', petSpeech.textContent);
        }
        return;
      }

      const stepCfg = puzzle.steps[currentMultiStepIndex];
      if (!stepCfg) return;

      const isStepValid = stepCfg.validMoves.some(m => m.x === gx && m.y === gy);
      if (isStepValid) {
        const res = engine.play(gx, gy, puzzle.playerColor);
        if (!res.success) {
          SoundEffects.playGentleError();
          petSpeech.textContent = `这里不能下哦：${res.reason}`;
          if (VoiceNarrator.isEnabled()) {
            VoiceNarrator.speakError('suicide', petSpeech.textContent);
          }
          return;
        }
        if (res.captures.length > 0) SoundEffects.playCapture();
        else SoundEffects.playStone();
        drawBoard();

        currentMultiStepIndex++;
        if (stepCfg.aiReply && currentMultiStepIndex < puzzle.steps.length) {
          isAnimatingFollowUp = true;
          petSpeech.textContent = stepCfg.stepTip || "走对啦！看看白棋怎么应对...";
          const replyTimer = setTimeout(() => {
            const replyRes = engine.play(stepCfg.aiReply.x, stepCfg.aiReply.y, stepCfg.aiReply.color || WHITE);
            if (replyRes.success) {
              if (replyRes.captures.length > 0) SoundEffects.playCapture();
              else SoundEffects.playStone();
              drawBoard();
            }
            isAnimatingFollowUp = false;
            if (VoiceNarrator.isEnabled()) {
              VoiceNarrator.speakStepContinue(petSpeech.textContent);
            }
          }, 380);
          followUpTimers.push(replyTimer);
        } else if (currentMultiStepIndex >= puzzle.steps.length) {
          onPuzzleComplete(puzzle);
        }
      } else {
        SoundEffects.playGentleError();
        recordPuzzleMistake(puzzle.id);
        const coordKey = `${gx},${gy}`;
        const customHint = puzzle.wrongMoveHints && puzzle.wrongMoveHints[coordKey];
        if (customHint) {
          petSpeech.textContent = customHint;
          if (VoiceNarrator.isEnabled()) {
            VoiceNarrator.speakWrong(puzzle.id, customHint);
          }
        } else {
          const test = engine.testMove(gx, gy, puzzle.playerColor);
          if (!test.valid) {
            petSpeech.textContent = `这里不能下哦：${test.reason}`;
            if (VoiceNarrator.isEnabled()) {
              VoiceNarrator.speakError('suicide', petSpeech.textContent);
            }
          } else {
            petSpeech.textContent = currentMultiStepIndex === 0
              ? "这一步没有达到连环攻击的效果呢，先看看【📖 看原理图解】吧！"
              : "前面走对啦，这一步还差一点点，再仔细看看白棋刚刚的应手哦！";
            if (VoiceNarrator.isEnabled()) {
              VoiceNarrator.speakWrong(puzzle.id, petSpeech.textContent);
            }
          }
        }
      }
    }
  }

  // 全屏勋章成就解锁喜报弹窗
  function showBadgeUnlockCelebration(puzzle, onConfirm) {
    if (!badgeModal) {
      if (onConfirm) onConfirm();
      return;
    }
    const badgeInfo = (typeof BADGE_DEFINITIONS !== 'undefined' ? BADGE_DEFINITIONS : []).find(b => b.name === puzzle.badge) || { icon: '🏅' };
    if (badgeModalIcon) badgeModalIcon.textContent = badgeInfo.icon || '🏅';
    if (badgeModalTitle) badgeModalTitle.textContent = `获颁【${puzzle.badge}】专属勋章！`;
    if (badgeModalDesc) {
      badgeModalDesc.innerHTML = `太棒啦！你成功攻克了<strong>${puzzle.title}</strong>！<br><span style="color:#d35400;font-weight:800;">【${puzzle.badge}】专属荣誉勋章已在勋章馆中璀璨点亮！</span><br><br><span style="color:#747d8c;font-size:14px;line-height:1.5;">${puzzle.explain}</span>`;
    }
    badgeModal.classList.add('show');
    if (badgeUnlockEmblemStage) {
      spawnBadgeParticles(badgeUnlockEmblemStage, 'tier-legendary', 2, true);
      badgeUnlockEmblemStage.onclick = () => {
        spawnBadgeParticles(badgeUnlockEmblemStage, 'tier-legendary', 2, true);
        if (typeof SoundEffects.playBadgeSpin === 'function') {
          SoundEffects.playBadgeSpin('tier-legendary', 2);
        }
      };
    }
    if (btnBadgeModalConfirm) {
      btnBadgeModalConfirm.onclick = () => {
        SoundEffects.playClick();
        badgeModal.classList.remove('show');
        if (onConfirm) onConfirm();
      };
    }
  }

  // 闯关通关庆祝
  function onPuzzleComplete(puzzle) {
    SoundEffects.playSuccess();
    petSpeech.textContent = puzzle.successMsg;
    if (VoiceNarrator.isEnabled()) {
      VoiceNarrator.speakSuccess(puzzle.id, puzzle.voiceSuccess || puzzle.successMsg);
    }

    const isFirstUnlock = !userProgress.unlockedBadges.includes(puzzle.badge);
    if (!userProgress.passedPuzzles.includes(puzzle.id)) {
      userProgress.passedPuzzles.push(puzzle.id);
    }
    clearPuzzleMistake(puzzle.id);
    const todayIds = getDailyChallengeIds();
    if (todayIds.includes(puzzle.id) && userProgress.dailyChallenge && !userProgress.dailyChallenge.doneIds.includes(puzzle.id)) {
      userProgress.dailyChallenge.doneIds.push(puzzle.id);
    }
    const nextId = puzzle.id + 1;
    if (isFirstUnlock) {
      userProgress.unlockedBadges.push(puzzle.badge);
    }
    userProgress.stars += 3;
    saveProgress();
    renderLevelChips();
    renderBadges();

    const proceedToNext = () => {
      if (currentStage === 'daily') {
        const dailyIds = getDailyChallengeIds();
        const doneIds = (userProgress.dailyChallenge && userProgress.dailyChallenge.doneIds) || [];
        const nextDailyId = dailyIds.find(id => id !== puzzle.id && !doneIds.includes(id));
        if (nextDailyId) {
          showVictoryModal({
            title: `📅 今日三题已完成 ${doneIds.filter(id => dailyIds.includes(id)).length}/3！`,
            desc: `${puzzle.successMsg}\n\n【知识点】：${puzzle.explain}`,
            actionText: "继续下一道每日题！",
            onAction: () => loadPuzzle(nextDailyId - 1)
          });
        } else {
          awardSpecialBadge('每日打卡能手');
          showVictoryModal({
            title: "🎉 今日三题全部打卡成功！",
            desc: `${puzzle.successMsg}\n\n太棒啦！今天的 3 道巩固挑战已全部通关！`,
            actionText: "回到正常闯关",
            onAction: () => switchStage('beginner', 0)
          });
        }
        return;
      }

      if (currentStage === 'wrong') {
        const remainWrongIds = Object.entries(userProgress.wrongCounts || {})
          .filter(([, cnt]) => cnt > 0)
          .sort((a, b) => b[1] - a[1])
          .map(([id]) => Number(id));
        if (remainWrongIds.length > 0) {
          showVictoryModal({
            title: "📌 错题攻克成功！",
            desc: `${puzzle.successMsg}\n\n还有 ${remainWrongIds.length} 道错题等你攻克，加油！`,
            actionText: "攻克下一道错题！",
            onAction: () => loadPuzzle(remainWrongIds[0] - 1)
          });
        } else {
          awardSpecialBadge('错题终结者');
          showVictoryModal({
            title: "🌟 错题本已全部清零！",
            desc: `${puzzle.successMsg}\n\n所有做错过的题目都被你彻底掌握啦！`,
            actionText: "回到正常闯关",
            onAction: () => switchStage('beginner', 0)
          });
        }
        return;
      }

      showVictoryModal({
        title: "闯关大成功！★★★",
        desc: `${puzzle.successMsg}\n\n【知识点】：${puzzle.explain}`,
        actionText: nextId <= PUZZLE_LEVELS.length ? "下一关！" : "再玩一次",
        onAction: () => {
          if (nextId <= PUZZLE_LEVELS.length) {
            loadPuzzle(nextId - 1);
          } else {
            loadPuzzle(0);
          }
        }
      });
    };

    // 首次获得勋章时，弹出全屏荣耀成就大喜报！
    if (isFirstUnlock) {
      showBadgeUnlockCelebration(puzzle, proceedToNext);
    } else {
      proceedToNext();
    }
  }

  // 实战教学联动：一键跳转复习对应教学关卡与气泡富文本渲染
  let lastMoveWasPlayerTesuji = false;

  function jumpToLessonLevel(levelId) {
    const idx = PUZZLE_LEVELS.findIndex(p => p.id === levelId);
    if (idx !== -1) {
      currentPuzzleIndex = idx;
      tabAcademy.click();
    }
  }

  function renderSpeechWithLessonLink(text, levelId, tacticName, isPraise = false) {
    petSpeech.innerHTML = '';
    if (isPraise) {
      const badge = document.createElement('span');
      badge.className = 'tesuji-praise-badge';
      badge.textContent = '🌟 学以致用';
      petSpeech.appendChild(badge);
    }
    const textSpan = document.createElement('span');
    textSpan.textContent = isPraise
      ? text.replace(/^🌟\s*(学以致用！|妙手生花！|高手风范！|火眼金睛！|势如破竹！|威力无穷！|好险呀！)?/, '')
      : text;
    petSpeech.appendChild(textSpan);

    if (levelId) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hint-lesson-link';
      btn.textContent = `📖 复习第${levelId}关：${tacticName}`;
      btn.onclick = (e) => {
        e.stopPropagation();
        jumpToLessonLevel(levelId);
      };
      petSpeech.appendChild(btn);
    }
  }

  // 对弈模式玩家走子
  function handleMatchMove(gx, gy) {
    const playColor = BLACK; // 玩家始终执黑
    if (engine.turn !== playColor) return;

    const prevEngine = ai.cloneEngine(engine);
    const res = engine.play(gx, gy, playColor);
    if (!res.success) {
      SoundEffects.playGentleError();
      petSpeech.textContent = `这里不能下：${res.reason}`;
      if (VoiceNarrator.isEnabled()) {
        if (engine.board[gy][gx] !== EMPTY) {
          VoiceNarrator.speakError('occupied', petSpeech.textContent);
        } else {
          VoiceNarrator.speakError('suicide', petSpeech.textContent);
        }
      }
      return;
    }
    telescopeHotspots = [];
    expandRingCoord = null;
    recordPlayerThinkMove();
    const prevEst = prevEngine.estimateTerritory();
    const curEst = engine.estimateTerritory();
    const prevDiff = prevEst.blackScore - prevEst.whiteScore;
    const curDiff = curEst.blackScore - curEst.whiteScore;
    const diffGain = curDiff - prevDiff;
    if (curDiff < minTerritoryDiff) minTerritoryDiff = curDiff;

    updateCachedInfluence();
    matchMoveLog.push({
      moveNum: matchMoveLog.length + 1,
      color: playColor,
      x: gx,
      y: gy,
      captures: res.captures.length,
      territoryDiff: curDiff,
      diffGain,
      boardBefore: prevEngine.board.map(r => [...r]),
      boardAfter: engine.board.map(r => [...r]),
      capturedAfter: { ...engine.capturedStones }
    });

    // 对弈过程绝对静默沉浸：不展示妙招/好棋/扩地喝彩提示，全部留待局后全盘复盘总结讲解
    if (res.captures.length > 0) {
      SoundEffects.playCapture();
    } else {
      SoundEffects.playStone();
      const oppStonesInAtari = engine.getAllGroups().filter(g => g.color === WHITE && g.libertyCount === 1);
      if (oppStonesInAtari.length > 0) {
        SoundEffects.playAtari();
      }
    }

    updateScoreDisplay();
    drawBoard();

    // 胜负判定（吃子棋或盘满）
    if (checkGameEnd()) return;

    // 轮到 AI 落子（清理历史异步定时器，彻底杜绝竞态穿透）
    clearAITimer();
    isAITurn = true;
    aiTimer = setTimeout(() => {
      aiTimer = null;
      if (currentMode !== 'match' || engine.turn !== WHITE) {
        isAITurn = false;
        return;
      }
      aiMove();
    }, 520);
  }

  // AI 智能走子
  function aiMove() {
    if (currentMode !== 'match' || engine.turn !== WHITE) {
      isAITurn = false;
      return;
    }
    const aiColor = WHITE;
    const prevBoard = engine.board.map(r => [...r]);
    const best = ai.getBestMove(engine, aiColor, isCaptureGameMode);

    if (!best) {
      // AI Pass
      engine.pass();
      const passEst = engine.estimateTerritory();
      matchMoveLog.push({
        moveNum: matchMoveLog.length + 1,
        color: aiColor,
        isPass: true,
        territoryDiff: passEst.blackScore - passEst.whiteScore,
        boardBefore: prevBoard,
        boardAfter: engine.board.map(r => [...r]),
        capturedAfter: { ...engine.capturedStones }
      });
      if (turnBannerText) turnBannerText.textContent = "对手停一手 (Pass)，轮到你落子";
      isAITurn = false;
      drawBoard();
      if (!checkGameEnd()) {
        startPlayerThinkTimer();
      }
      return;
    }

    const res = engine.play(best.x, best.y, aiColor);
    if (res.success) {
      const aiEst = engine.estimateTerritory();
      const aiDiff = aiEst.blackScore - aiEst.whiteScore;
      if (aiDiff < minTerritoryDiff) minTerritoryDiff = aiDiff;
      updateCachedInfluence();
      matchMoveLog.push({
        moveNum: matchMoveLog.length + 1,
        color: aiColor,
        x: best.x,
        y: best.y,
        captures: res.captures.length,
        territoryDiff: aiDiff,
        boardBefore: prevBoard,
        boardAfter: engine.board.map(r => [...r]),
        capturedAfter: { ...engine.capturedStones }
      });
      // 对弈中保持静默专注：仅播放清脆落子/提子/打吃音效，不弹妙招/绝技提示
      if (res.captures.length > 0) {
        SoundEffects.playCapture();
      } else {
        SoundEffects.playStone();
        const playerInAtari = engine.getAllGroups().filter(g => g.color === BLACK && g.libertyCount === 1);
        if (playerInAtari.length > 0) {
          SoundEffects.playAtari();
        }
      }
    }

    isAITurn = false;
    updateScoreDisplay();
    drawBoard();
    if (!checkGameEnd()) {
      startPlayerThinkTimer();
    }
  }

  // 胜负判定与自适应等级调整
  function checkGameEnd() {
    const blackCaps = engine.capturedStones[BLACK];
    const whiteCaps = engine.capturedStones[WHITE];

    // 吃子模式
    if (isCaptureGameMode) {
      if (whiteCaps >= targetCaptures) {
        // 玩家（黑方）吃满白子，玩家胜利！
        handleGameOver(true, `率先吃满 ${targetCaptures} 颗棋子！`);
        return true;
      }
      if (blackCaps >= targetCaptures) {
        // AI（白方）吃满黑子，AI 胜利
        handleGameOver(false, `萌宠率先吃满了 ${targetCaptures} 颗棋子哦！`);
        return true;
      }
    } else {
      // 庄园争夺战（点目模式）：提供更充裕的中盘与官子争夺空间（7路32手 / 9路56手 / 13路110手 / 19路200手）
      const maxMoves = engine.size === 7 ? 32 : (engine.size === 9 ? 56 : (engine.size === 13 ? 110 : 200));
      if (engine.history.length >= maxMoves) {
        const est = engine.estimateTerritory();
        const playerWon = est.blackScore > est.whiteScore;
        handleGameOver(playerWon, `已达手数上限（${engine.history.length}手）！秋收大丰收结算：黑棋 ${est.blackScore} 目 vs 白棋 ${est.whiteScore} 目`);
        return true;
      }
    }

    // 连续两次虚手或无子可下
    if (engine.history.length >= 2) {
      const last = engine.history[engine.history.length - 1];
      const prev = engine.history[engine.history.length - 2];
      if (last.lastMove && last.lastMove.pass && prev.lastMove && prev.lastMove.pass) {
        const est = engine.estimateTerritory();
        const playerWon = est.blackScore > est.whiteScore;
        handleGameOver(playerWon, `双方连续停手终局！秋收大丰收：黑棋 ${est.blackScore} 目 vs 白棋 ${est.whiteScore} 目`);
        return true;
      }
    }

    return false;
  }

  function handleGameOver(playerWon, reason, opts = {}) {
    pausePlayerThinkTimer();
    const result = ai.recordGameResult(playerWon);
    const finalEst = !isCaptureGameMode ? engine.estimateTerritory() : null;
    const arenaEval = !isCaptureGameMode
      ? evaluateTerritoryArenaMatch(playerWon, finalEst, !!opts.isEarlySettlement)
      : { counted: false, newlyEarned: [], reportText: '' };

    const openEarnedArenaBadges = arenaEval.newlyEarned.length > 0
      ? () => {
          pendingHighlightArenaBadgeId = arenaEval.newlyEarned[arenaEval.newlyEarned.length - 1].id;
          currentBadgeCategory = 'arena';
          tabBadges.click();
        }
      : null;

    if (playerWon) {
      userProgress.gamesWon++;
      let extraNotice = '';
      if (!isCaptureGameMode) {
        userProgress.territoryWins = (userProgress.territoryWins || 0) + 1;
        const newlyEarned = [];
        if (engine.capturedStones[WHITE] <= 1 && awardSpecialBadge('不战而胜')) newlyEarned.push('🕊️ 不战而胜');
        if (finalEst.blackScore >= 25 && awardSpecialBadge('庄园大丰收')) newlyEarned.push('🌾 庄园大丰收');
        if (minTerritoryDiff <= -5 && awardSpecialBadge('逆风翻盘王')) newlyEarned.push('⚖️ 逆风翻盘王');
        if (newlyEarned.length > 0) {
          extraNotice = `\n✨ 获颁庄园实战勋章：${newlyEarned.join('、')}！`;
        }
      }
      saveProgress();
      renderMatchWeaponsBar();
      renderBadges();
      if (result.promoted) {
        SoundEffects.playLevelUp();
        if (VoiceNarrator.isEnabled()) {
          VoiceNarrator.speakMatchEvent('match_promote', `恭喜你连胜晋级到了${result.newRank.name}，解锁了新对手${result.newRank.animal}！`);
        }
        showVictoryModal({
          title: "🎉 恭喜晋级新段位！",
          desc: `连胜晋级！你成功晋升到了【${result.newRank.name}】！\n解锁了新对手【${result.newRank.animal}】！${extraNotice}${arenaEval.reportText}`,
          actionText: "挑战新对手",
          onAction: () => {
            if (selectOpponentRank) selectOpponentRank.value = String(ai.currentRankIndex);
            try { localStorage.setItem('kids_go_rank_idx', String(ai.currentRankIndex)); } catch (_) {}
            initMatchView();
          },
          secondaryText: matchMoveLog.length >= 2 ? "🕰️ 坐熊猫时光机（领复盘勋章）" : null,
          onSecondary: () => startMatchReview(),
          arenaBadgesText: openEarnedArenaBadges ? `✨ 旋转欣赏新勋章 (${arenaEval.newlyEarned.length}枚)` : null,
          onArenaBadges: openEarnedArenaBadges
        });
      } else {
        SoundEffects.playSuccess();
        if (VoiceNarrator.isEnabled()) {
          VoiceNarrator.speakMatchEvent('match_win', `太棒啦！${reason}`);
        }
        showVictoryModal({
          title: "🏆 对局大获全胜！",
          desc: `太棒啦！${reason}${extraNotice}${arenaEval.reportText}\n坐上熊猫时光机看看你的神仙一招、玩变魔术还能点亮 3D 复盘勋章哦！`,
          actionText: "再来一局",
          onAction: () => {
            resetMatch();
          },
          secondaryText: matchMoveLog.length >= 2 ? "🕰️ 坐熊猫时光机（领复盘勋章）" : null,
          onSecondary: () => startMatchReview(),
          arenaBadgesText: openEarnedArenaBadges ? `✨ 旋转欣赏新勋章 (${arenaEval.newlyEarned.length}枚)` : null,
          onArenaBadges: openEarnedArenaBadges
        });
      }
    } else {
      saveProgress();
      renderBadges();
      SoundEffects.playGentleError();
      const hintText = "差一点点就赢啦！坐上熊猫时光机玩个小魔术，不仅能变强还能领 3D 复盘勋章哦！";
      if (VoiceNarrator.isEnabled()) {
        VoiceNarrator.speakMatchEvent('match_lose', hintText);
      }
      showVictoryModal({
        title: "🌿 棋艺切磋完成",
        desc: `${reason}${arenaEval.reportText}\n${hintText}`,
        actionText: "重新挑战",
        onAction: () => {
          resetMatch();
        },
        secondaryText: matchMoveLog.length >= 2 ? "🕰️ 坐熊猫时光机（领复盘勋章）" : null,
        onSecondary: () => startMatchReview(),
        arenaBadgesText: openEarnedArenaBadges ? `✨ 旋转欣赏新勋章 (${arenaEval.newlyEarned.length}枚)` : null,
        onArenaBadges: openEarnedArenaBadges
      });
    }

    updatePetCard();
  }

  // ====== 6. 界面与控制器状态更新 ======
  function updateScoreDisplay() {
    blackScoreEl.textContent = engine.capturedStones[WHITE]; // 黑棋吃到的白子数
    whiteScoreEl.textContent = engine.capturedStones[BLACK]; // 白棋吃到的黑子数
    updateTurnIndicator();
    updateManorScale();
  }

  // 对弈回合指示：高亮当前行棋方阵营卡 + 棋盘上方紧凑 HUD 条
  function updateTurnIndicator() {
    const inMatch = currentMode === 'match';
    if (matchHudStrip) matchHudStrip.style.display = inMatch ? 'flex' : 'none';
    if (turnBanner) turnBanner.style.display = inMatch ? 'flex' : 'none';
    if (!inMatch) {
      if (manorScaleBar) manorScaleBar.style.display = 'none';
      return;
    }

    const rank = ai.getCurrentRank();
    if (opponentSideName) opponentSideName.textContent = `${rank.icon} ${rank.animal}`;

    const playerTurn = engine.turn === BLACK;
    if (playerSideBlack) playerSideBlack.classList.toggle('active', playerTurn);
    if (playerSideWhite) playerSideWhite.classList.toggle('active', !playerTurn);

    if (turnBanner) turnBanner.classList.toggle('opponent', !playerTurn);
    if (turnBannerStone) {
      turnBannerStone.classList.toggle('black', playerTurn);
      turnBannerStone.classList.toggle('white', !playerTurn);
    }
    if (turnBannerText) {
      turnBannerText.textContent = playerTurn
        ? '👉 轮到你啦！请下黑棋'
        : `${rank.icon} ${rank.animal}思考中…`;
    }
  }

  function updatePetCard() {
    const rank = ai.getCurrentRank();
    petAvatar.textContent = rank.icon;
    petName.textContent = rank.name;
    petRank.textContent = rank.title;
    if (currentMode === 'match' && btnStartPractice) {
      btnStartPractice.style.display = 'none';
    }
  }

  function showVictoryModal({ title, desc, actionText, onAction, secondaryText = null, onSecondary = null, arenaBadgesText = null, onArenaBadges = null }) {
    modalTitle.textContent = title;
    modalDesc.innerText = desc;
    btnModalAction.textContent = actionText;
    btnModalAction.onclick = () => {
      victoryModal.classList.remove('show');
      if (onAction) onAction();
    };
    if (btnModalSecondary) {
      if (secondaryText && onSecondary) {
        btnModalSecondary.textContent = secondaryText;
        btnModalSecondary.style.display = 'block';
        btnModalSecondary.onclick = () => {
          victoryModal.classList.remove('show');
          onSecondary();
        };
      } else {
        btnModalSecondary.style.display = 'none';
      }
    }
    if (btnModalArenaBadges) {
      if (arenaBadgesText && onArenaBadges) {
        btnModalArenaBadges.textContent = arenaBadgesText;
        btnModalArenaBadges.style.display = 'block';
        btnModalArenaBadges.onclick = () => {
          victoryModal.classList.remove('show');
          onArenaBadges();
        };
      } else {
        btnModalArenaBadges.style.display = 'none';
      }
    }
    victoryModal.classList.add('show');
  }

  // 隐藏试题标准答案面版与棋盘高亮
  function hidePuzzleAnswer() {
    showPuzzleAnswer = false;
    if (answerRevealBox) answerRevealBox.style.display = 'none';
    if (btnShowAnswerText) {
      btnShowAnswerText.textContent = '显示答案';
    }
  }

  // 生成当前关卡的标准答案文字与语音详解
  function getPuzzleAnswerDetails(puzzle) {
    if (!puzzle) return { html: '', speech: '' };
    const formatPt = (p) => `<strong>第${p.x + 1}列·第${p.y + 1}行</strong>`;

    if (puzzle.type === 'situation_judge') {
      const correct = (puzzle.judgeOptions || []).find(o => o.isCorrect);
      return {
        html: `<strong>💡 标准答案：</strong>选择【${correct ? correct.label : '⚫ 黑棋庄园领先'}】。${puzzle.explain || ''}`,
        speech: puzzle.answerSpeech || puzzle.explain || puzzle.successMsg
      };
    }

    if (puzzle.type === 'identify_liberties') {
      const pts = puzzle.targetPoints || [];
      const coordsHtml = pts.map((p, i) => `★${i + 1}(${formatPt(p)})`).join('、');
      return {
        html: `<strong>💡 标准答案（共 ${pts.length} 口气）：</strong>点击棋盘金星 ${coordsHtml}。`,
        speech: puzzle.answerSpeech || puzzle.successMsg
      };
    }

    if (puzzle.type === 'identify_suicide') {
      const pts = puzzle.targetPoints || [];
      const p = pts[0] || { x: 2, y: 2 };
      return {
        html: `<strong>💡 标准答案（禁着点）：</strong>点击白棋包围圈中心 <strong>★禁(${formatPt(p)})</strong>。`,
        speech: puzzle.answerSpeech || puzzle.successMsg
      };
    }

    if (puzzle.type === 'identify_false_eye') {
      const pts = puzzle.targetPoints || [];
      const p = pts[0] || { x: 3, y: 3 };
      return {
        html: `<strong>💡 标准答案（假眼位置）：</strong>点击缺少斜角保护的 <strong>★假眼(${formatPt(p)})</strong>。`,
        speech: puzzle.answerSpeech || puzzle.successMsg
      };
    }

    // play_move
    const moves = puzzle.validMoves || [];
    const coordsHtml = moves.map((p, i) => (moves.length > 1 ? `★${i + 1}(${formatPt(p)})` : `★正解(${formatPt(p)})`)).join(' 或 ');
    let seqNote = '';
    if (Array.isArray(puzzle.followUpSequence) && puzzle.followUpSequence.length > 0) {
      const seqStr = puzzle.followUpSequence
        .map((s, i) => `${i + 2}${s.color === BLACK ? '黑' : '白'}(${s.x + 1},${s.y + 1})`)
        .join(' → ');
      seqNote = ` <span style="color:#b45309;">（后续连招：${seqStr}）</span>`;
    }
    return {
      html: `<strong>💡 标准答案：</strong>落子于棋盘金星 ${coordsHtml}${seqNote}。`,
      speech: puzzle.answerSpeech || puzzle.successMsg
    };
  }

  // 同步更新熊猫导师卡片顶部胶囊状态
  function syncAcademyHeaderUI(puzzle) {
    if (!puzzle) return;
    if (petAvatar) petAvatar.textContent = '🐼';
    if (petName) petName.textContent = puzzle.title;
    if (petRank) petRank.textContent = puzzle.category;
    if (academyStepPills) academyStepPills.style.display = 'inline-flex';

    const steps = puzzle.teachingSteps || [];
    if (btnTabTeach1 && steps[0]) {
      btnTabTeach1.textContent = steps[0].shortLabel || '📖 图解1';
      btnTabTeach1.style.display = '';
    } else if (btnTabTeach1) {
      btnTabTeach1.style.display = 'none';
    }

    if (btnTabTeach2 && steps[1]) {
      btnTabTeach2.textContent = steps[1].shortLabel || '📖 图解2';
      btnTabTeach2.style.display = '';
    } else if (btnTabTeach2) {
      btnTabTeach2.style.display = 'none';
    }

    const isPractice = academySubMode === 'practice';
    if (petCard) {
      petCard.classList.toggle('mode-teach', !isPractice);
    }
    if (btnTabPractice) btnTabPractice.classList.toggle('active', isPractice);
    if (btnTabTeach1) btnTabTeach1.classList.toggle('active', !isPractice && currentTeachStepIndex === 0);
    if (btnTabTeach2) btnTabTeach2.classList.toggle('active', !isPractice && currentTeachStepIndex === 1);

    if (btnTeachText) {
      if (isPractice) {
        btnTeachText.textContent = '看原理图解';
      } else if (currentTeachStepIndex < steps.length - 1) {
        btnTeachText.textContent = '下一张图解';
      } else {
        btnTeachText.textContent = '返回去闯关';
      }
    }
  }

  // 切换显示/隐藏本题标准答案
  function togglePuzzleAnswer() {
    SoundEffects.playClick();
    if (currentMode !== 'academy') return;

    if (showPuzzleAnswer) {
      hidePuzzleAnswer();
      drawBoard();
      return;
    }

    // 如果当前在看图解，先切回练习盘面再标出正解
    if (academySubMode === 'teach') {
      startPracticePhase(true);
    }

    showPuzzleAnswer = true;
    const puzzle = PUZZLE_LEVELS[currentPuzzleIndex];
    const details = getPuzzleAnswerDetails(puzzle);

    if (answerRevealText) {
      answerRevealText.innerHTML = details.html;
    }
    if (answerRevealBox) {
      answerRevealBox.style.display = 'flex';
    }
    if (btnShowAnswerText) {
      btnShowAnswerText.textContent = '隐藏答案';
    }

    drawBoard();
    VoiceNarrator.speakAnswer(puzzle.id, details.speech, true);
  }

  // 一键在棋盘上自动走子演示本题标准答案
  function autoPlayPuzzleAnswer() {
    SoundEffects.playClick();
    if (currentMode !== 'academy') return;
    const puzzle = PUZZLE_LEVELS[currentPuzzleIndex];
    if (!puzzle) return;

    // 先重置到干净的练习棋盘，但保留答案面板展示
    startPracticePhase(true);
    showPuzzleAnswer = true;
    const details = getPuzzleAnswerDetails(puzzle);
    if (answerRevealText) answerRevealText.innerHTML = details.html;
    if (answerRevealBox) answerRevealBox.style.display = 'flex';
    if (btnShowAnswerText) {
      btnShowAnswerText.textContent = '隐藏答案';
    }
    drawBoard();

    if (puzzle.type === 'identify_liberties' || puzzle.type === 'identify_suicide' || puzzle.type === 'identify_false_eye') {
      const pts = puzzle.targetPoints || [];
      pts.forEach((pt, idx) => {
        const t = setTimeout(() => {
          if (currentMode !== 'academy') return;
          handlePuzzleMove(pt.x, pt.y);
        }, (idx + 1) * 480);
        followUpTimers.push(t);
      });
    } else if (puzzle.type === 'play_move') {
      const mv = (puzzle.validMoves && puzzle.validMoves[0]) || null;
      if (mv) {
        const t = setTimeout(() => {
          if (currentMode !== 'academy') return;
          handlePuzzleMove(mv.x, mv.y);
        }, 420);
        followUpTimers.push(t);
      }
    } else if (puzzle.type === 'multi_step' && Array.isArray(puzzle.steps)) {
      const s0 = puzzle.steps[0] && puzzle.steps[0].validMoves && puzzle.steps[0].validMoves[0];
      const s1 = puzzle.steps[1] && puzzle.steps[1].validMoves && puzzle.steps[1].validMoves[0];
      if (s0) {
        const t1 = setTimeout(() => {
          if (currentMode !== 'academy') return;
          handlePuzzleMove(s0.x, s0.y);
        }, 420);
        followUpTimers.push(t1);
      }
      if (s1) {
        const t2 = setTimeout(() => {
          if (currentMode !== 'academy') return;
          handlePuzzleMove(s1.x, s1.y);
        }, 1250);
        followUpTimers.push(t2);
      }
    } else if (puzzle.type === 'situation_judge') {
      const t = setTimeout(() => {
        if (currentMode !== 'academy') return;
        if (situationJudgeBar) situationJudgeBar.style.display = 'none';
        onPuzzleComplete(puzzle);
      }, 650);
      followUpTimers.push(t);
    }
  }

  // 切换到指定【原理图解】步骤（先教学再练习原则：先直观演示棋理与语音讲解，辅以醒目大按钮引导练习）
  function startTeachingPhase(stepIndex = 0) {
    clearAITimer();
    clearHint();
    clearFollowUpTimers();
    hidePuzzleAnswer();
    const puzzle = PUZZLE_LEVELS[currentPuzzleIndex];
    const steps = puzzle.teachingSteps || [];
    if (steps.length === 0) {
      startPracticePhase();
      return;
    }

    academySubMode = 'teach';
    currentTeachStepIndex = Math.max(0, Math.min(stepIndex, steps.length - 1));
    const step = steps[currentTeachStepIndex];
    puzzleIdentifiedPoints.clear();

    engine.loadBoard(step.board || puzzle.initialBoard, puzzle.playerColor);

    syncAcademyHeaderUI(puzzle);
    if (voiceBtnText && !VoiceNarrator.isSpeakingNow()) {
      voiceBtnText.textContent = '听图解讲解';
    }

    // 展现“先教学再练习”大按钮
    if (situationJudgeBar) situationJudgeBar.style.display = 'none';
    if (btnStartPractice) {
      btnStartPractice.style.display = 'flex';
    }

    const nextHint = currentTeachStepIndex < steps.length - 1
      ? '（听完讲解后，点下方绿色大按钮或点「🎯 动手闯关」开始做题）'
      : '（听完讲解后，点下方绿色大按钮即可动手闯关！）';
    petSpeech.innerHTML = `<strong>${step.title}</strong><br>${step.text} <span style="color:#1e90ff;font-weight:700;">${nextHint}</span>`;

    renderLevelChips();
    resizeCanvas();

    VoiceNarrator.speakTeach(puzzle.id, currentTeachStepIndex, step.voice || step.text, true);
  }

  // 进入当前关卡的【动手闯关练习】阶段（零阻断，进关直接可落子）
  function startPracticePhase(suppressVoice = false) {
    clearAITimer();
    clearHint();
    clearFollowUpTimers();
    hidePuzzleAnswer();
    const puzzle = PUZZLE_LEVELS[currentPuzzleIndex];
    academySubMode = 'practice';
    currentMultiStepIndex = 0;
    puzzleIdentifiedPoints.clear();

    // 动手练习模式下隐藏“开始做题”按钮
    if (btnStartPractice) {
      btnStartPractice.style.display = 'none';
    }
    if (situationJudgeBar) {
      if (puzzle.type === 'situation_judge' && Array.isArray(puzzle.judgeOptions)) {
        situationJudgeBar.innerHTML = '';
        puzzle.judgeOptions.forEach(opt => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'judge-choice-btn';
          btn.textContent = opt.label;
          btn.onclick = () => {
            if (isAnimatingFollowUp) return;
            if (opt.isCorrect) {
              SoundEffects.playSuccess();
              situationJudgeBar.style.display = 'none';
              onPuzzleComplete(puzzle);
            } else {
              SoundEffects.playGentleError();
              recordPuzzleMistake(puzzle.id);
              petSpeech.textContent = "再仔细对比一下全盘两家的大块领地哦，看看哪边的庄园更宽阔！";
              if (VoiceNarrator.isEnabled()) {
                VoiceNarrator.speakError('judge_wrong', petSpeech.textContent);
              }
            }
          };
          situationJudgeBar.appendChild(btn);
        });
        situationJudgeBar.style.display = 'flex';
      } else {
        situationJudgeBar.style.display = 'none';
      }
    }

    engine.loadBoard(puzzle.initialBoard, puzzle.playerColor);

    syncAcademyHeaderUI(puzzle);
    if (voiceBtnText && !VoiceNarrator.isSpeakingNow()) {
      voiceBtnText.textContent = '听师傅读题';
    }

    petSpeech.innerHTML = `<strong>🎯 闯关任务：</strong>${puzzle.tip}`;

    renderLevelChips();
    resizeCanvas();

    if (!suppressVoice) {
      VoiceNarrator.speakPuzzle(puzzle.id, puzzle.voiceTip || puzzle.tip, false);
    }
  }

  // 阶段切换：'beginner' (1~10), 'intermediate' (11~20), 'advanced' (21~30), 'master' (31~40), 'combo' (41~50), 'daily' (每日三题), 'wrong' (错题巩固)
  function switchStage(stage, targetIndex = null) {
    if (stage === 'wrong') {
      const wrongIds = Object.entries(userProgress.wrongCounts || {})
        .filter(([, cnt]) => cnt > 0)
        .sort((a, b) => b[1] - a[1])
        .map(([id]) => Number(id));
      if (wrongIds.length === 0) {
        SoundEffects.playSuccess();
        petSpeech.textContent = "🌟 太棒啦！目前错题本空空的，说明你做过的题目都掌握得很扎实哦！";
        return;
      }
    }

    currentStage = stage;
    if (btnStageBeginner) btnStageBeginner.classList.toggle('active', currentStage === 'beginner');
    if (btnStageIntermediate) btnStageIntermediate.classList.toggle('active', currentStage === 'intermediate');
    if (btnStageAdvanced) btnStageAdvanced.classList.toggle('active', currentStage === 'advanced');
    if (btnStageMaster) btnStageMaster.classList.toggle('active', currentStage === 'master');
    if (btnStageCombo) btnStageCombo.classList.toggle('active', currentStage === 'combo');
    if (btnStageTerritory) btnStageTerritory.classList.toggle('active', currentStage === 'territory');
    if (btnStageDaily) btnStageDaily.classList.toggle('active', currentStage === 'daily');
    if (btnStageWrong) btnStageWrong.classList.toggle('active', currentStage === 'wrong');

    if (targetIndex !== null) {
      loadPuzzle(targetIndex, true);
      return;
    }

    if (currentStage === 'daily') {
      const dailyIds = getDailyChallengeIds();
      const doneIds = (userProgress.dailyChallenge && userProgress.dailyChallenge.doneIds) || [];
      const firstUnfinished = dailyIds.find(id => !doneIds.includes(id)) || dailyIds[0] || 1;
      loadPuzzle(firstUnfinished - 1, true);
      return;
    }

    if (currentStage === 'wrong') {
      const wrongIds = Object.entries(userProgress.wrongCounts || {})
        .filter(([, cnt]) => cnt > 0)
        .sort((a, b) => b[1] - a[1])
        .map(([id]) => Number(id));
      loadPuzzle(wrongIds[0] - 1, true);
      return;
    }

    let minIdx = 0;
    let maxIdx = 9;
    if (currentStage === 'intermediate') {
      minIdx = 10;
      maxIdx = 19;
    } else if (currentStage === 'advanced') {
      minIdx = 20;
      maxIdx = 29;
    } else if (currentStage === 'master') {
      minIdx = 30;
      maxIdx = 39;
    } else if (currentStage === 'combo') {
      minIdx = 40;
      maxIdx = 49;
    } else if (currentStage === 'territory') {
      minIdx = 50;
      maxIdx = Math.min(59, PUZZLE_LEVELS.length - 1);
    }
    if (currentPuzzleIndex < minIdx || currentPuzzleIndex > maxIdx) {
      loadPuzzle(minIdx, true);
    } else {
      renderLevelChips();
    }
  }

  // 加载指定关卡（遵循“先教学再练习”原则：默认 startInTeach = true 展示原理图解，再引导动手闯关）
  function loadPuzzle(index, startInTeach = true) {
    clearAITimer();
    clearHint();
    clearFollowUpTimers();
    if (scoreBox) scoreBox.style.display = 'none';
    currentPuzzleIndex = index;
    currentMultiStepIndex = 0;

    // 若非每日/错题筛选模式，自动同步所属六阶段
    if (currentStage !== 'daily' && currentStage !== 'wrong') {
      if (index >= 50 && currentStage !== 'territory') {
        currentStage = 'territory';
      } else if (index >= 40 && index < 50 && currentStage !== 'combo') {
        currentStage = 'combo';
      } else if (index >= 30 && index < 40 && currentStage !== 'master') {
        currentStage = 'master';
      } else if (index >= 20 && index < 30 && currentStage !== 'advanced') {
        currentStage = 'advanced';
      } else if (index >= 10 && index < 20 && currentStage !== 'intermediate') {
        currentStage = 'intermediate';
      } else if (index < 10 && currentStage !== 'beginner') {
        currentStage = 'beginner';
      }
    }

    const puzzle = PUZZLE_LEVELS[index];
    updateCachedInfluence();
    if (startInTeach && puzzle.teachingSteps && puzzle.teachingSteps.length > 0) {
      startTeachingPhase(0);
    } else {
      startPracticePhase();
    }
  }

  // 渲染关卡选项卡（支持5大阶段、每日三题与错题巩固）
  function renderLevelChips() {
    if (!levelChipsContainer) return;
    levelChipsContainer.innerHTML = '';
    let activeChipEl = null;

    if (btnStageBeginner) btnStageBeginner.classList.toggle('active', currentStage === 'beginner');
    if (btnStageIntermediate) btnStageIntermediate.classList.toggle('active', currentStage === 'intermediate');
    if (btnStageAdvanced) btnStageAdvanced.classList.toggle('active', currentStage === 'advanced');
    if (btnStageMaster) btnStageMaster.classList.toggle('active', currentStage === 'master');
    if (btnStageCombo) btnStageCombo.classList.toggle('active', currentStage === 'combo');
    if (btnStageTerritory) btnStageTerritory.classList.toggle('active', currentStage === 'territory');
    if (btnStageDaily) btnStageDaily.classList.toggle('active', currentStage === 'daily');
    if (btnStageWrong) btnStageWrong.classList.toggle('active', currentStage === 'wrong');
    updateWrongCountBadge();

    let stagePuzzles = [];
    if (currentStage === 'daily') {
      const dailyIds = getDailyChallengeIds();
      stagePuzzles = dailyIds.map(id => PUZZLE_LEVELS.find(p => p.id === id)).filter(Boolean);
    } else if (currentStage === 'wrong') {
      const wrongIds = Object.entries(userProgress.wrongCounts || {})
        .filter(([, cnt]) => cnt > 0)
        .sort((a, b) => b[1] - a[1])
        .map(([id]) => Number(id));
      stagePuzzles = wrongIds.map(id => PUZZLE_LEVELS.find(p => p.id === id)).filter(Boolean);
      if (stagePuzzles.length === 0) {
        const emptyHint = document.createElement('span');
        emptyHint.style.cssText = 'color:#2ed573;font-weight:800;font-size:15px;padding:8px 12px;';
        emptyHint.textContent = '🌟 太棒了，目前没有错题需要巩固！';
        levelChipsContainer.appendChild(emptyHint);
        return;
      }
    } else {
      let startIdx = 0;
      let endIdx = 10;
      if (currentStage === 'intermediate') {
        startIdx = 10;
        endIdx = 20;
      } else if (currentStage === 'advanced') {
        startIdx = 20;
        endIdx = 30;
      } else if (currentStage === 'master') {
        startIdx = 30;
        endIdx = 40;
      } else if (currentStage === 'combo') {
        startIdx = 40;
        endIdx = 50;
      } else if (currentStage === 'territory') {
        startIdx = 50;
        endIdx = PUZZLE_LEVELS.length;
      }
      stagePuzzles = PUZZLE_LEVELS.slice(startIdx, endIdx);
    }

    stagePuzzles.forEach((p) => {
      const idx = p.id - 1;
      const chip = document.createElement('div');
      const isPassed = userProgress.passedPuzzles.includes(p.id);
      const isActive = idx === currentPuzzleIndex;
      chip.className = `level-chip ${isActive ? 'active' : ''} ${isPassed ? 'passed' : ''}`;
      chip.textContent = `${p.id}. ${p.category}`;
      chip.onclick = () => {
        SoundEffects.playClick();
        loadPuzzle(idx, true);
      };
      if (isActive) activeChipEl = chip;
      levelChipsContainer.appendChild(chip);
    });
    if (activeChipEl && typeof activeChipEl.scrollIntoView === 'function') {
      requestAnimationFrame(() => {
        activeChipEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      });
    }
  }

  // 勋章定义清单（涵盖全部30关对应的专属荣誉勋章）
  const BADGE_DEFINITIONS = [
    { name: "入门徽章", icon: "🌱", desc: "完成数气启蒙" },
    { name: "观察小能手", icon: "🔍", desc: "掌握角边死活" },
    { name: "吃子小神童", icon: "🥕", desc: "掌握提子技巧" },
    { name: "威风凛凛", icon: "⚡", desc: "熟练运用打吃" },
    { name: "逃脱大师", icon: "🏃", desc: "成功逃脱虎口" },
    { name: "智慧之眼", icon: "👁️", desc: "识别禁着陷阱" },
    { name: "大门守卫", icon: "🚪", desc: "掌握门吃技巧" },
    { name: "爱心怀抱", icon: "🤗", desc: "掌握抱吃技巧" },
    { name: "不败宗师", icon: "🏰", desc: "掌握两眼活棋" },
    { name: "追击神将", icon: "🐏", desc: "完成扭羊头征子" },
    { name: "双响炮神", icon: "💣", desc: "掌握双打吃手筋" },
    { name: "天罗地网", icon: "🕸️", desc: "掌握飞枷吃子" },
    { name: "以退为进", icon: "🪃", desc: "掌握倒扑舍子妙手" },
    { name: "断路斩将", icon: "⚔️", desc: "掌握接不归战法" },
    { name: "劈山神斧", icon: "🪓", desc: "掌握挖与夹手筋" },
    { name: "明察秋毫", icon: "🧐", desc: "准确识别真眼与假眼" },
    { name: "一击必杀", icon: "🎯", desc: "掌握破眼杀棋急所" },
    { name: "包子大厨", icon: "🥟", desc: "掌握滚打包收战法" },
    { name: "和平使者", icon: "🕊️", desc: "领悟双活共生之道" },
    { name: "金鸡至尊", icon: "👑", desc: "掌握金鸡独立绝技" },
    { name: "丁四克星", icon: "🎯", desc: "掌握丁四破眼要害" },
    { name: "屠龙破刃", icon: "🗡️", desc: "掌握刀把五聚杀绝技" },
    { name: "傲雪寒梅", icon: "🌸", desc: "掌握梅花五点心神技" },
    { name: "缩头入壳", icon: "🐢", desc: "掌握乌龟不出头包收" },
    { name: "独具慧眼", icon: "👁️‍🗨️", desc: "掌握有眼杀无眼铁律" },
    { name: "紧气神扑", icon: "⚡", desc: "掌握扑紧气杀气手筋" },
    { name: "水底潜龙", icon: "🌊", desc: "掌握二路下水托渡连络" },
    { name: "迂回神算", icon: "🌀", desc: "掌握拐弯征子空间计算" },
    { name: "抢先收官", icon: "👑", desc: "掌握一线先手扳粘官子" },
    { name: "围棋小大师", icon: "🌟", desc: "通关全部30关终极大考" },
    { name: "金角小霸王", icon: "👑", desc: "掌握金角银边高效率" },
    { name: "大局统帅", icon: "🦅", desc: "识破蝇头小利抢占大场" },
    { name: "脱先勇士", icon: "⚡", desc: "告别二路爬行争夺先手" },
    { name: "舍得大师", icon: "🎁", desc: "学会弃子争先构建外势" },
    { name: "明察秋毫", icon: "🛡️", desc: "急所先补防患于未然" },
    { name: "沉着冷静", icon: "🧘", desc: "活棋莫补果断脱先" },
    { name: "步步为营", icon: "🏰", desc: "立足边线完美拆二" },
    { name: "斩龙神将", icon: "⚔️", desc: "宏观分断敌方大龙" },
    { name: "轻灵如燕", icon: "🕊️", desc: "妙手侵消压制大模样" },
    { name: "秋收大庄主", icon: "🌾", desc: "终局点目收获金色庄园" },
    { name: "连环猎手", icon: "⚡", desc: "掌握双打之后果断提吃" },
    { name: "追风神将", icon: "🌪️", desc: "完成连续扭羊头征子" },
    { name: "反杀奇兵", icon: "🪃", desc: "完成先扑后吃连环倒扑" },
    { name: "金剪断龙", icon: "✂️", desc: "掌握先挤后断滚打包收" },
    { name: "破城先锋", icon: "🗡️", desc: "掌握先缩后点杀棋次序" },
    { name: "铜墙铁壁", icon: "🧱", desc: "掌握一路先手扳粘官子" },
    { name: "铁血金鸡", icon: "🐓", desc: "掌握金鸡独立连环杀" },
    { name: "神机网捕", icon: "🕸️", desc: "掌握声东击西先打后拦" },
    { name: "连环破阵", icon: "💥", desc: "掌握曲四大眼连续破眼" },
    { name: "连环棋圣", icon: "🏆", desc: "通关全部50关终极加冕" },
    { name: "庄园估势官", icon: "⚖️", desc: "学会判断全盘局势谁领先" },
    { name: "稳健领主", icon: "🏰", desc: "领先时稳守大空莫贪小便宜" },
    { name: "破空奇兵", icon: "🗡️", desc: "落后时勇敢打入破对手大空" },
    { name: "立体架构师", icon: "🧱", desc: "拆边跳出构建全盘立体大空" },
    { name: "借力宗师", icon: "🌊", desc: "借攻敌之势顺手围住大庄园" },
    { name: "效率之星", icon: "⭐", desc: "拒绝重复低效走棋，抢占大场" },
    { name: "天王山霸主", icon: "⛰️", desc: "抢占双方交界消长必争要点" },
    { name: "浅消大师", icon: "🕊️", desc: "轻灵浅消瓦解对手大模样" },
    { name: "外势建筑师", icon: "🛡️", desc: "弃子筑墙构建压倒性黄金外势" },
    { name: "全盘大元帅", icon: "🗺️", desc: "通关全部60关控盘大局加冕" }
  ];

  // 同步勋章馆分类显示状态
  function syncBadgeCategoryVisibility() {
    if (badgeCategoryTabs && typeof badgeCategoryTabs.querySelectorAll === 'function') {
      badgeCategoryTabs.querySelectorAll('.badge-cat-tab').forEach(btn => {
        const cat = btn.dataset ? btn.dataset.cat : '';
        if (btn.classList) btn.classList.toggle('active', cat === currentBadgeCategory);
      });
    }
    if (typeof document.querySelectorAll === 'function') {
      document.querySelectorAll('[data-badge-section]').forEach(sec => {
        const secName = sec.dataset ? sec.dataset.badgeSection : '';
        sec.style.display = (currentBadgeCategory === 'all' || secName === currentBadgeCategory) ? '' : 'none';
      });
    }
  }

  // 渲染荣誉徽章馆（围地竞技场 5 维 20 枚 + 真 3D 双面立体勋章 + 庄园法宝 + 六大专题皇冠 + 趣味挑战 + 60 关技能）
  function renderBadges() {
    ensureTerritoryStats();
    const badgeGrid = document.getElementById('badgeGrid');
    const arenaGrid = document.getElementById('territoryArenaBadgesGrid');
    const weaponsGrid = document.getElementById('weaponsLoadoutGrid');
    const crownsGrid = document.getElementById('crownsGrid');
    const specialGrid = document.getElementById('specialBadgesGrid');
    const rankTitleEl = document.getElementById('playerRankTitle');
    if (!badgeGrid) return;

    const unlockedCount = userProgress.unlockedBadges.length;
    if (unlockedBadgesCount) {
      unlockedBadgesCount.textContent = unlockedCount;
    }
    const arenaUnlockedCount = userProgress.territoryBadges.length;
    if (unlockedArenaBadgesCount) {
      unlockedArenaBadgesCount.textContent = arenaUnlockedCount;
    }
    if (catArenaCount) {
      catArenaCount.textContent = `${arenaUnlockedCount}/${TERRITORY_ARENA_BADGES.length}`;
    }
    if (rankTitleEl) {
      rankTitleEl.textContent = getPlayerRankTitle();
    }
    if (badgeProgressBar) {
      const pct = Math.min(100, Math.round((unlockedCount / BADGE_DEFINITIONS.length) * 100));
      badgeProgressBar.style.width = `${pct}%`;
    }

    // 0. 围地竞技场战绩看板与 5 维 20 枚专属勋章
    const tStats = userProgress.territoryStats;
    const statPlaysEl = document.getElementById('arenaStatPlays');
    const statWinsEl = document.getElementById('arenaStatWins');
    const statMarginEl = document.getElementById('arenaStatMargin');
    const statThinkEl = document.getElementById('arenaStatThink');
    const statReviewEl = document.getElementById('arenaStatReview');
    const nextTargetBar = document.getElementById('arenaNextTargetBar');

    if (statPlaysEl) statPlaysEl.textContent = `${tStats.gamesPlayed} 盘`;
    if (statWinsEl) statWinsEl.textContent = `${tStats.wins} 胜 / 最高连胜 ${tStats.maxStreak}`;
    if (statMarginEl) statMarginEl.textContent = `累计 ${tStats.totalWinMargin} 目 / 最高 ${tStats.bestWinMargin}`;
    if (statThinkEl) {
      const totalMins = Math.floor((tStats.totalThinkSeconds || 0) / 60);
      const remSecs = (tStats.totalThinkSeconds || 0) % 60;
      statThinkEl.textContent = totalMins > 0 ? `${totalMins} 分 ${remSecs} 秒` : `${remSecs} 秒`;
    }
    if (statReviewEl) {
      statReviewEl.textContent = `${tStats.reviewsCompleted || 0} 盘 / 改写 ${tStats.reviewMagicFound || 0} 招`;
    }
    if (nextTargetBar) {
      nextTargetBar.textContent = getNextArenaBadgeHint();
    }

    if (arenaSubFilterBar && typeof arenaSubFilterBar.querySelectorAll === 'function') {
      arenaSubFilterBar.querySelectorAll('.arena-sub-pill').forEach(btn => {
        const dim = btn.dataset ? btn.dataset.dim : '';
        if (btn.classList) btn.classList.toggle('active', dim === currentArenaSubFilter);
      });
    }

    let highlightCardEl = null;
    if (arenaGrid) {
      arenaGrid.innerHTML = '';
      const filteredArenaBadges = currentArenaSubFilter === 'all'
        ? TERRITORY_ARENA_BADGES
        : TERRITORY_ARENA_BADGES.filter(b => b.dim === currentArenaSubFilter);

      filteredArenaBadges.forEach(b => {
        const prog = b.getProgress(tStats);
        const unlocked = userProgress.territoryBadges.includes(b.id) || prog.unlocked;
        if (unlocked && !userProgress.territoryBadges.includes(b.id)) {
          userProgress.territoryBadges.push(b.id);
        }
        const pct = Math.min(100, Math.round(prog.ratio * 100));
        const card = document.createElement('div');
        card.className = `badge-item arena-badge-card ${unlocked ? `unlocked ${b.tier}` : ''}`;
        if (card.dataset) card.dataset.badgeId = b.id;
        card.innerHTML = `
          <div class="arena-dim-tag dim-${b.dim}">${b.dimLabel}</div>
          ${build3DMedallionHTML({
            icon: b.icon,
            unlocked,
            backGlyph: b.backGlyph || b.icon,
            backTag: '围地竞技'
          })}
          <div class="badge-name">${b.name}</div>
          <div class="badge-ribbon">${unlocked ? '围地荣耀 ★' : '挑战中'}</div>
          <div class="badge-status">${b.desc}</div>
          <div class="arena-card-progress">
            <div class="arena-card-progress-track">
              <div class="arena-card-progress-fill" style="width: ${unlocked ? 100 : pct}%;"></div>
            </div>
            <div class="arena-card-progress-text">${unlocked ? '✨ 已点亮（点我旋转）' : prog.text}</div>
          </div>
        `;
        attachBadgeCardInteraction(card, {
          comboKey: b.id,
          name: b.name,
          icon: b.icon,
          unlocked,
          tierClass: b.tier,
          categoryLabel: `🏰 围地竞技场 · ${b.dimLabel}`,
          desc: b.desc,
          progressText: prog.text,
          backGlyph: b.backGlyph || b.icon,
          backTag: '围地竞技'
        });
        if (pendingHighlightArenaBadgeId && b.id === pendingHighlightArenaBadgeId) {
          highlightCardEl = { card, badge: b };
        }
        arenaGrid.appendChild(card);
      });
    }

    // 1. 庄园法宝装备栏
    if (weaponsGrid) {
      weaponsGrid.innerHTML = '';
      WEAPON_DEFINITIONS.forEach(w => {
        const unlocked = w.check();
        const card = document.createElement('div');
        card.className = `weapon-card ${unlocked ? 'unlocked' : ''}`;
        card.innerHTML = `
          ${build3DMedallionHTML({
            icon: w.icon,
            unlocked,
            backGlyph: w.icon,
            backTag: '庄园法宝'
          })}
          <div class="badge-name">${w.name}</div>
          <div class="badge-status" style="color:${unlocked ? '#d35400' : '#747d8c'};">${unlocked ? '✨ 已装备生效' : w.unlockDesc}</div>
          <div style="font-size:12px;color:#57606f;margin-top:4px;line-height:1.35;">${w.desc}</div>
        `;
        attachBadgeCardInteraction(card, {
          comboKey: `weapon_${w.id}`,
          name: w.name,
          icon: w.icon,
          unlocked,
          tierClass: 'tier-legendary',
          categoryLabel: '🎒 庄园法宝',
          desc: w.desc,
          progressText: w.unlockDesc,
          backGlyph: w.icon,
          backTag: '庄园法宝'
        });
        if (!unlocked && typeof w.targetPuzzleIdx === 'number') {
          const goBtn = document.createElement('button');
          goBtn.type = 'button';
          goBtn.className = 'weapon-go-btn';
          goBtn.textContent = '👉 去闯关解锁';
          goBtn.onclick = (e) => {
            if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
            SoundEffects.playClick();
            tabAcademy.click();
            loadPuzzle(w.targetPuzzleIdx, true);
          };
          card.appendChild(goBtn);
        }
        weaponsGrid.appendChild(card);
      });
    }

    // 2. 六大专题毕业大皇冠
    if (crownsGrid) {
      crownsGrid.innerHTML = '';
      const unlockedCrowns = getUnlockedCrowns().map(c => c.id);
      CROWN_DEFINITIONS.forEach(c => {
        const unlocked = unlockedCrowns.includes(c.id);
        const passedInRange = Array.from({ length: c.range[1] - c.range[0] + 1 }, (_, i) => c.range[0] + i)
          .filter(id => userProgress.passedPuzzles.includes(id)).length;
        const card = document.createElement('div');
        card.className = `crown-card ${unlocked ? 'unlocked' : ''}`;
        card.innerHTML = `
          ${build3DMedallionHTML({
            icon: c.icon,
            unlocked,
            backGlyph: '👑',
            backTag: '毕业皇冠'
          })}
          <div class="badge-name">${c.name}</div>
          <div class="badge-status">${unlocked ? '👑 已加冕' : `进度 ${passedInRange}/10 关`}</div>
          <div style="font-size:12px;color:#57606f;margin-top:4px;">${c.desc}</div>
        `;
        attachBadgeCardInteraction(card, {
          comboKey: c.id,
          name: c.name,
          icon: c.icon,
          unlocked,
          tierClass: 'tier-legendary',
          categoryLabel: '👑 专题毕业大皇冠',
          desc: c.desc,
          progressText: `进度 ${passedInRange}/10 关`,
          backGlyph: '👑',
          backTag: '毕业皇冠'
        });
        crownsGrid.appendChild(card);
      });
    }

    // 3. 庄园实战趣味挑战勋章
    if (specialGrid) {
      specialGrid.innerHTML = '';
      const earnedSpecial = userProgress.specialBadges || [];
      SPECIAL_BADGE_DEFINITIONS.forEach((sb, idx) => {
        const unlocked = earnedSpecial.includes(sb.name);
        const card = document.createElement('div');
        card.className = `badge-item ${unlocked ? 'unlocked tier-legendary' : ''}`;
        card.innerHTML = `
          ${build3DMedallionHTML({
            icon: sb.icon,
            unlocked,
            backGlyph: sb.icon,
            backTag: '传奇实战'
          })}
          <div class="badge-name">${sb.name}</div>
          <div class="badge-ribbon">${unlocked ? '传奇实战章' : '待挑战'}</div>
          <div class="badge-status">${sb.desc}</div>
        `;
        attachBadgeCardInteraction(card, {
          comboKey: `special_${idx}`,
          name: sb.name,
          icon: sb.icon,
          unlocked,
          tierClass: 'tier-legendary',
          categoryLabel: '🌟 庄园实战趣味挑战',
          desc: sb.desc,
          progressText: sb.desc,
          backGlyph: sb.icon,
          backTag: '传奇实战'
        });
        specialGrid.appendChild(card);
      });
    }

    // 4. 全套 60 关技能荣誉勋章（立体 3D 双面珐琅奖章 + 稀有度分级）
    badgeGrid.innerHTML = '';
    BADGE_DEFINITIONS.forEach((b, idx) => {
      const unlocked = userProgress.unlockedBadges.includes(b.name);
      const tierClass = idx >= 50 ? 'tier-legendary' : (idx >= 40 ? 'tier-amethyst' : (idx >= 20 ? 'tier-sapphire' : 'tier-emerald'));
      const tierLabel = idx >= 50 ? '控盘传说' : (idx >= 40 ? '紫金连环' : (idx >= 20 ? '曜蓝高阶' : '翠玉启蒙'));
      const card = document.createElement('div');
      card.className = `badge-item ${unlocked ? `unlocked ${tierClass}` : ''}`;
      card.innerHTML = `
        ${build3DMedallionHTML({
          icon: b.icon,
          unlocked,
          backGlyph: b.icon,
          backTag: `第${idx + 1}关`
        })}
        <div class="badge-name">${b.name}</div>
        <div class="badge-ribbon">${unlocked ? `${tierLabel} ★★★` : `第${idx + 1}关`}</div>
        <div class="badge-status">${b.desc}</div>
      `;
      attachBadgeCardInteraction(card, {
        comboKey: `skill_${idx + 1}`,
        name: b.name,
        icon: b.icon,
        unlocked,
        tierClass,
        categoryLabel: `🏅 第 ${idx + 1} 关技能勋章`,
        desc: b.desc,
        progressText: `通关第 ${idx + 1} 关即可点亮`,
        backGlyph: b.icon,
        backTag: `第${idx + 1}关`
      });
      badgeGrid.appendChild(card);
    });

    syncBadgeCategoryVisibility();

    if (highlightCardEl && highlightCardEl.card) {
      const targetCard = highlightCardEl.card;
      const targetBadge = highlightCardEl.badge;
      pendingHighlightArenaBadgeId = null;
      requestAnimationFrame(() => {
        if (typeof targetCard.scrollIntoView === 'function') {
          targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        const st = typeof targetCard.querySelector === 'function' ? targetCard.querySelector('.badge-medallion-stage') : null;
        if (st) {
          triggerBadgeSpin(st, { unlocked: true, tierClass: targetBadge.tier, comboKey: targetBadge.id });
        }
      });
    }
  }

  // 渲染局后复盘 SVG 局势走势迷你折线图
  function renderReviewChart() {
    if (!reviewChartBox) return;
    const trend = reviewData && Array.isArray(reviewData.territoryTrend) ? reviewData.territoryTrend : [];
    if (trend.length < 2) {
      reviewChartBox.style.display = 'none';
      return;
    }
    reviewChartBox.style.display = 'block';
    const maxAbs = Math.max(8, ...trend.map(t => Math.abs(t.diff || 0)));
    const w = 260;
    const h = 56;
    const midY = h / 2;
    const n = trend.length;
    const pts = trend.map((t, idx) => {
      const px = (idx / Math.max(1, n - 1)) * (w - 16) + 8;
      const py = midY - ((t.diff || 0) / maxAbs) * (h * 0.4);
      return { px, py, moveNum: t.moveNum, diff: t.diff || 0 };
    });
    const pathD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.px.toFixed(1)},${p.py.toFixed(1)}`).join(' ');
    const lastPt = pts[pts.length - 1];
    const diffStr = lastPt.diff >= 0 ? `黑+${lastPt.diff}目` : `白+${Math.abs(lastPt.diff)}目`;

    const markerDots = [];
    (reviewData.highlights || []).forEach(hl => {
      const p = pts[hl.moveNum - 1];
      if (p) markerDots.push(`<circle cx="${p.px.toFixed(1)}" cy="${p.py.toFixed(1)}" r="3.2" fill="#2ed573" stroke="#fff" stroke-width="1"/>`);
    });
    (reviewData.mistakes || []).forEach(ms => {
      const p = pts[ms.moveNum - 1];
      if (p) markerDots.push(`<circle cx="${p.px.toFixed(1)}" cy="${p.py.toFixed(1)}" r="3.4" fill="#ff4757" stroke="#fff" stroke-width="1"/>`);
    });
    const curPt = reviewCursor > 0 ? pts[Math.min(reviewCursor - 1, pts.length - 1)] : pts[0];

    const hitZones = pts.map(p =>
      `<rect x="${(p.px - 6).toFixed(1)}" y="0" width="12" height="${h}" fill="transparent" data-move="${p.moveNum}" style="cursor:pointer;"/>`
    ).join('');

    reviewChartBox.innerHTML = `
      <div class="review-chart-title">
        <span>📈 局势走势（点节点可跳转）</span>
        <span>终局 ${diffStr}</span>
      </div>
      <svg viewBox="0 0 ${w} ${h}" width="100%" height="56" style="display:block; background:#fafcff; border-radius:8px;">
        <line x1="6" y1="${midY}" x2="${w - 6}" y2="${midY}" stroke="#dfe6e9" stroke-dasharray="3,3" stroke-width="1"/>
        <path d="${pathD}" fill="none" stroke="#0984e3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        ${markerDots.join('')}
        ${curPt ? `<circle cx="${curPt.px.toFixed(1)}" cy="${curPt.py.toFixed(1)}" r="4.5" fill="#ffa502" stroke="#2d3436" stroke-width="1.5"/>` : ''}
        ${hitZones}
      </svg>
    `;
    const svgEl = reviewChartBox.querySelector('svg');
    if (svgEl) {
      svgEl.onclick = (e) => {
        const mvAttr = e.target && e.target.getAttribute ? e.target.getAttribute('data-move') : null;
        if (mvAttr) {
          const mvNum = parseInt(mvAttr, 10);
          if (!Number.isNaN(mvNum)) {
            SoundEffects.playClick();
            renderReviewStep(mvNum);
          }
        }
      };
    }
  }

  // 渲染复盘分类清单（失误 / 妙招 / 转折）
  function renderReviewItemsList(selectedMoveNum = null) {
    if (!reviewItemsList || !reviewData) return;
    const mistakes = reviewData.mistakes || [];
    const highlights = reviewData.highlights || [];
    const turning = reviewData.turningPoints || [];

    if (reviewMistakeCount) reviewMistakeCount.textContent = String(mistakes.length);
    if (reviewHighlightCount) reviewHighlightCount.textContent = String(highlights.length);
    if (reviewTurningCount) reviewTurningCount.textContent = String(turning.length);

    if (btnTabMistakes) btnTabMistakes.classList.toggle('active', activeReviewTab === 'mistakes');
    if (btnTabHighlights) btnTabHighlights.classList.toggle('active', activeReviewTab === 'highlights');
    if (btnTabTurning) btnTabTurning.classList.toggle('active', activeReviewTab === 'turning');

    let list = mistakes;
    let badgeClass = 'mistake';
    if (activeReviewTab === 'highlights') {
      list = highlights;
      badgeClass = 'highlight';
    } else if (activeReviewTab === 'turning') {
      list = turning;
      badgeClass = 'turning';
    }

    reviewItemsList.innerHTML = '';
    if (list.length === 0) {
      const emptyEl = document.createElement('div');
      emptyEl.className = 'review-item-preview';
      emptyEl.style.padding = '10px';
      emptyEl.style.textAlign = 'center';
      emptyEl.textContent = activeReviewTab === 'mistakes'
        ? '🎉 太棒啦！整局没有发现明显大失误！'
        : (activeReviewTab === 'highlights' ? '本局暂无特别标注的亮点，多试试手筋和大场哦！' : '本局双方局势平稳过渡，没有剧烈逆转。');
      reviewItemsList.appendChild(emptyEl);
      return;
    }

    list.forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `review-item-card${selectedMoveNum === item.moveNum ? ' active' : ''}`;
      const tagText = badgeClass === 'mistake'
        ? `亏 ~${item.loss}分`
        : (badgeClass === 'highlight' ? (item.gainLabel || '好棋') : `±${item.swing}目`);
      btn.innerHTML = `
        <div class="review-item-head">
          <span>${item.title}</span>
          <span class="review-badge-tag ${badgeClass}">${tagText}</span>
        </div>
        <div class="review-item-preview">${item.explanation}</div>
      `;
      btn.onclick = () => {
        SoundEffects.playClick();
        renderReviewStep(item.moveNum);
      };
      reviewItemsList.appendChild(btn);
    });
  }

  function renderReviewReportSummary() {
    if (!reviewSummaryCard || !reviewData || !reviewData.summary) return;
    const s = reviewData.summary;
    const diffLabel = s.finalDiff >= 0 ? `黑领先 ${s.finalDiff} 目` : `白领先 ${Math.abs(s.finalDiff)} 目`;
    const tipsHtml = (s.coachingTips || []).map(t => `<div>💡 ${t}</div>`).join('');
    reviewSummaryCard.innerHTML = `
      <div class="review-summary-head">
        <span>📋 全盘复盘总结 (${s.totalMoves}手)</span>
        <span>${isCaptureGameMode ? '吃子模式' : diffLabel}</span>
      </div>
      <div>${s.overallComment}</div>
      <div class="review-phases-row">
        <div class="review-phase-pill">布局：${s.openingGrade}</div>
        <div class="review-phase-pill">中盘：${s.middleGrade}</div>
        <div class="review-phase-pill">收官：${s.endgameGrade}</div>
      </div>
      <div class="review-tips-list">${tipsHtml}</div>
    `;
  }

  // 停止“棋局小电影”自动播放定时器
  function stopReviewAutoPlay() {
    if (reviewAutoPlayTimer) {
      clearInterval(reviewAutoPlayTimer);
      reviewAutoPlayTimer = null;
    }
    if (btnReviewAutoPlay) {
      btnReviewAutoPlay.innerHTML = '<span>🎬</span> 看庄园怎么长大的';
    }
  }

  // 儿童大白话故事语音朗读（复用已有离线音频或浏览器 TTS，绝不发 /api/tts）
  function speakReviewStoryText(clipName, text, isManual = false) {
    reviewLastSpeechClip = clipName || null;
    reviewLastSpeechText = text || '';
    if (!text) return;
    if (!isManual && !VoiceNarrator.isEnabled()) return;
    if (clipName && typeof VoiceNarrator.speakReview === 'function') {
      VoiceNarrator.speakReview(clipName, text, isManual);
    } else if (typeof VoiceNarrator.speak === 'function') {
      VoiceNarrator.speak(text, isManual);
    }
  }

  // 为小朋友提炼「绘本 3 步小故事」页（①夸夸高光 → ②时光机变魔术 1~2 处 → ③寻宝成功领贴纸与3D勋章）
  function buildReviewStorySlides(data, moveLog) {
    const slides = [];
    const highlights = (data && Array.isArray(data.highlights)) ? data.highlights : [];
    const mistakes = (data && Array.isArray(data.mistakes)) ? data.mistakes : [];

    // 第 1 站：夸夸神仙一招
    if (highlights.length > 0) {
      slides.push({
        kind: 'highlight',
        dotLabel: '🌟 高光',
        item: highlights[0]
      });
    } else {
      // 无显式高光时，找出孩子下的最后一手并温柔表扬
      const lastBlack = [...moveLog].reverse().find(m => m.color === BLACK && !m.isPass) || moveLog[moveLog.length - 1];
      slides.push({
        kind: 'highlight_fallback',
        dotLabel: '🌟 勇敢',
        entry: lastBlack
      });
    }

    // 第 2 站：时光机变魔术（精选最多 2 处，不贪多不疲劳）
    const selectedMagic = mistakes.slice(0, 2);
    if (selectedMagic.length > 0) {
      selectedMagic.forEach((ms, idx) => {
        slides.push({
          kind: 'magic',
          dotLabel: selectedMagic.length > 1 ? `🪄 魔法${idx + 1}` : '🪄 时光机',
          item: ms
        });
      });
    } else {
      slides.push({
        kind: 'perfect',
        dotLabel: '🏆 零漏招'
      });
    }

    // 第 3 站：寻宝成功 · 颁贴纸与 3D 勋章
    slides.push({
      kind: 'reward',
      dotLabel: '🏅 领勋章'
    });

    return slides;
  }

  function renderReviewStoryDots() {
    if (!reviewStoryDots) return;
    reviewStoryDots.innerHTML = '';
    reviewStorySlides.forEach((slide, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isDone = idx < reviewStoryIndex || (slide.kind === 'magic' && slide.item && reviewSolvedMoves.has(slide.item.moveNum));
      btn.className = `review-story-dot${idx === reviewStoryIndex ? ' active' : ''}${isDone && idx !== reviewStoryIndex ? ' done' : ''}`;
      btn.textContent = `${idx + 1}. ${slide.dotLabel}`;
      btn.onclick = () => {
        SoundEffects.playClick();
        renderReviewStorySlide(idx);
      };
      reviewStoryDots.appendChild(btn);
    });
  }

  // 渲染绘本故事的当前一页
  function renderReviewStorySlide(slideIdx, opts = {}) {
    if (!isReviewMode || !reviewData || reviewStorySlides.length === 0) return;
    stopReviewAutoPlay();
    reviewStoryIndex = Math.max(0, Math.min(slideIdx, reviewStorySlides.length - 1));
    const slide = reviewStorySlides[reviewStoryIndex];
    const isLastSlide = reviewStoryIndex === reviewStorySlides.length - 1;
    reviewTryState = null;
    reviewHighlight = null;

    if (reviewStorySubactions) reviewStorySubactions.style.display = 'none';
    if (btnReviewStorySecondary) {
      btnReviewStorySecondary.style.display = 'none';
      btnReviewStorySecondary.className = 'btn-story-helper';
    }
    if (btnReviewAutoPlay) btnReviewAutoPlay.style.display = 'none';

    if (slide.kind === 'highlight' && slide.item) {
      const hl = slide.item;
      const entry = matchMoveLog[hl.logIndex] || matchMoveLog[hl.moveNum - 1];
      if (entry) {
        reviewCursor = entry.moveNum;
        engine.loadBoard(entry.boardAfter, entry.color === BLACK ? WHITE : BLACK);
        engine.capturedStones = { ...(entry.capturedAfter || { 1: 0, 2: 0 }) };
        reviewHighlight = { type: 'best', x: entry.x, y: entry.y };
      }
      const praise = hl.kidPraise || hl.explanation;
      if (petSpeech) petSpeech.textContent = `🌟 ${praise}`;
      if (reviewStoryCard) {
        reviewStoryCard.className = 'review-story-card stage-highlight';
        reviewStoryCard.innerHTML = `
          <span class="review-story-badge">🌟 第 ${reviewStoryIndex + 1} 站 · 夸夸神仙一招</span>
          <h4 class="review-story-title">${hl.kidTitle || '🌟 超棒的闪光一招！'}</h4>
          <p class="review-story-text">${praise}</p>
        `;
      }
      if (btnReviewStoryPrimary) {
        const nextSlide = reviewStorySlides[reviewStoryIndex + 1];
        btnReviewStoryPrimary.innerHTML = nextSlide && nextSlide.kind === 'magic'
          ? '<span>🪄</span> 去玩时光机魔法！'
          : '<span>👉</span> 下一个惊喜！';
      }
      if (!opts.silent) speakReviewStoryText('review_best', praise, false);
    } else if (slide.kind === 'highlight_fallback') {
      const entry = slide.entry || matchMoveLog[matchMoveLog.length - 1];
      if (entry) {
        reviewCursor = entry.moveNum;
        engine.loadBoard(entry.boardAfter, entry.color === BLACK ? WHITE : BLACK);
        engine.capturedStones = { ...(entry.capturedAfter || { 1: 0, 2: 0 }) };
        if (!entry.isPass && typeof entry.x === 'number') {
          reviewHighlight = { type: 'best', x: entry.x, y: entry.y };
        }
      }
      const praise = '你坚持认真下完了这盘棋，每一步都在勇敢守护自己的小庄园！';
      if (petSpeech) petSpeech.textContent = `🌟 ${praise}`;
      if (reviewStoryCard) {
        reviewStoryCard.className = 'review-story-card stage-highlight';
        reviewStoryCard.innerHTML = `
          <span class="review-story-badge">🌟 第 ${reviewStoryIndex + 1} 站 · 勇敢小棋手</span>
          <h4 class="review-story-title">🌟 认真思考最棒啦！</h4>
          <p class="review-story-text">${praise}</p>
        `;
      }
      if (btnReviewStoryPrimary) {
        btnReviewStoryPrimary.innerHTML = '<span>🪄</span> 去玩时光机魔法！';
      }
      if (!opts.silent) speakReviewStoryText('review_no_mistake', praise, false);
    } else if (slide.kind === 'magic' && slide.item) {
      const ms = slide.item;
      const entryIdx = (typeof ms.logIndex === 'number' && matchMoveLog[ms.logIndex]) ? ms.logIndex : (ms.moveNum - 1);
      const entry = matchMoveLog[entryIdx];
      const prevEntry = entryIdx > 0 ? matchMoveLog[entryIdx - 1] : null;
      const solvedCoord = reviewSolvedMoves.get(ms.moveNum) || null;
      const alreadySolved = Boolean(solvedCoord);
      if (entry) {
        reviewCursor = entry.moveNum;
        engine.loadBoard(entry.boardBefore, BLACK);
        engine.capturedStones = { ...((prevEntry && prevEntry.capturedAfter) || entry.capturedBefore || { 1: 0, 2: 0 }) };
      }

      if (alreadySolved) {
        const showX = typeof solvedCoord.x === 'number' ? solvedCoord.x : ms.betterX;
        const showY = typeof solvedCoord.y === 'number' ? solvedCoord.y : ms.betterY;
        if (engine.testMove(showX, showY, BLACK).valid) {
          engine.play(showX, showY, BLACK);
        }
        reviewHighlight = { type: 'magic_solved', x: ms.x, y: ms.y, betterX: showX, betterY: showY };
        reviewTryState = { active: false, mistake: ms, attempts: 1, showHintRing: false, solved: true };
        const succ = ms.kidSuccess || '变魔术成功！这招让你的小庄园变大好多！';
        if (petSpeech) petSpeech.textContent = `🪄 ${succ}`;
        if (reviewStoryCard) {
          reviewStoryCard.className = 'review-story-card stage-magic solved';
          reviewStoryCard.innerHTML = `
            <span class="review-story-badge">✅ 魔法已点亮 · 收获 +${ms.estGainMu || 4} 目</span>
            <h4 class="review-story-title">🪄 变魔术大成功！</h4>
            <p class="review-story-text">${succ}</p>
            <div class="review-story-tip-pill">👀 看看棋盘上发光的绿圈，是不是比刚才的脚印 👣 更威风？</div>
          `;
        }
        if (btnReviewStoryPrimary) {
          btnReviewStoryPrimary.innerHTML = reviewStoryIndex + 1 < reviewStorySlides.length - 1
            ? '<span>🪄</span> 玩下一个魔法！'
            : '<span>🎁</span> 太棒了，去领贴纸和勋章！';
        }
      } else {
        reviewTryState = {
          active: true,
          mistake: ms,
          attempts: 0,
          showHintRing: false,
          solved: false
        };
        reviewHighlight = {
          type: 'magic_try',
          x: ms.x,
          y: ms.y,
          betterX: ms.betterX,
          betterY: ms.betterY,
          showHintRing: false
        };
        const q = ms.kidQuestion || '坐上时光机啦！刚才下在脚印那里，棋盘上藏着更厉害的一招，快点棋盘找找看！';
        if (petSpeech) petSpeech.textContent = `🪄 ${q}`;
        if (reviewStoryCard) {
          reviewStoryCard.className = 'review-story-card stage-magic';
          reviewStoryCard.innerHTML = `
            <span class="review-story-badge">🪄 第 ${reviewStoryIndex + 1} 站 · 时光机变魔术</span>
            <h4 class="review-story-title">🔮 ${ms.magicTitle || '找出藏起来的魔法一招！'}</h4>
            <p class="review-story-text">${q}</p>
            <div class="review-story-tip-pill">👆 直接点棋盘试试看！（👣 是刚才下的位置）</div>
          `;
        }
        if (btnReviewStoryPrimary) {
          btnReviewStoryPrimary.innerHTML = '<span>👀</span> 让熊猫直接变给我看';
        }
        if (reviewStorySubactions && btnReviewStorySecondary) {
          reviewStorySubactions.style.display = 'flex';
          btnReviewStorySecondary.style.display = 'inline-flex';
          btnReviewStorySecondary.innerHTML = '<span>⏭️</span> 先跳过，看下一站';
        }
        if (!opts.silent) speakReviewStoryText('review_mistake', q, false);
      }
    } else if (slide.kind === 'perfect') {
      const lastEntry = matchMoveLog[matchMoveLog.length - 1];
      if (lastEntry) {
        reviewCursor = lastEntry.moveNum;
        engine.loadBoard(lastEntry.boardAfter, lastEntry.color === BLACK ? WHITE : BLACK);
        engine.capturedStones = { ...(lastEntry.capturedAfter || { 1: 0, 2: 0 }) };
      }
      const msg = '哇塞！一整盘都没被时光机挑出大漏招，你就像稳重的小小围棋守门员！';
      if (petSpeech) petSpeech.textContent = `🏆 ${msg}`;
      if (reviewStoryCard) {
        reviewStoryCard.className = 'review-story-card stage-highlight';
        reviewStoryCard.innerHTML = `
          <span class="review-story-badge">🏆 零漏招彩蛋</span>
          <h4 class="review-story-title">✨ 时光机都挑不出毛病！</h4>
          <p class="review-story-text">${msg}</p>
        `;
      }
      if (btnReviewStoryPrimary) {
        btnReviewStoryPrimary.innerHTML = '<span>🎁</span> 去领贴纸和 3D 勋章！';
      }
      if (!opts.silent) speakReviewStoryText('review_no_mistake', msg, false);
    } else if (slide.kind === 'reward') {
      const lastEntry = matchMoveLog[matchMoveLog.length - 1];
      if (lastEntry) {
        reviewCursor = lastEntry.moveNum;
        engine.loadBoard(lastEntry.boardAfter, lastEntry.color === BLACK ? WHITE : BLACK);
        engine.capturedStones = { ...(lastEntry.capturedAfter || { 1: 0, 2: 0 }) };
      }

      // 到达终点站：满足围地对局 >= 6 手时记入有效复盘次数并触发 3D 勋章判定
      const canCountReview = !isCaptureGameMode && matchMoveLog.length >= 6;
      const isPerfect = (reviewData.mistakes || []).length === 0;
      if (canCountReview && !reviewSessionCounted) {
        reviewSessionCounted = true;
        evaluateReviewArenaBadges({ completedReview: true, magicFoundDelta: 0, isPerfectReview: isPerfect });
      }

      const stickers = (reviewData.summary && Array.isArray(reviewData.summary.stickers))
        ? reviewData.summary.stickers
        : [{ icon: '⭐', label: '复盘小明星', tone: 'gold' }];
      const cheer = (reviewData.summary && reviewData.summary.kidCheer)
        || '你已经完成这盘棋的寻宝故事啦，越来越像小大师咯！';
      const nextRevInfo = getNextReviewBadgeInfo();
      const pct = Math.min(100, Math.round((nextRevInfo.prog.ratio || 0) * 100));
      const medalLine = nextRevInfo.allUnlocked
        ? '🏆 全部 4 枚复盘 3D 勋章已集齐！'
        : `下一枚 3D 勋章：${nextRevInfo.badge.icon} ${nextRevInfo.badge.name}`;

      if (petSpeech) petSpeech.textContent = `🎉 ${cheer}`;
      if (reviewStoryCard) {
        reviewStoryCard.className = 'review-story-card stage-reward';
        const stickersHtml = stickers.map(st =>
          `<span class="review-sticker-pill tone-${st.tone || 'gold'}">${st.icon} ${st.label}</span>`
        ).join('');
        const shortGameNote = !isCaptureGameMode && matchMoveLog.length < 6
          ? '<div class="review-story-tip-pill">💡 下满 6 手再来坐时光机，就能给 3D 复盘勋章充能哦！</div>'
          : '';
        reviewStoryCard.innerHTML = `
          <span class="review-story-badge">🎉 寻宝大成功 · 获颁贴纸</span>
          <h4 class="review-story-title">🏅 本局成长小贴纸</h4>
          <div class="review-stickers-row">${stickersHtml}</div>
          <p class="review-story-text">${cheer}</p>
          <div class="review-medal-progress">
            <div class="review-medal-progress-head">
              <span>${medalLine}</span>
              <span>${nextRevInfo.prog.text}</span>
            </div>
            <div class="review-medal-track">
              <div class="review-medal-fill" style="width: ${pct}%;"></div>
            </div>
          </div>
          ${shortGameNote}
        `;
      }
      if (btnReviewStoryPrimary) {
        btnReviewStoryPrimary.innerHTML = '<span>🔄</span> 太好玩了，再来一局！';
      }
      if (reviewStorySubactions) {
        reviewStorySubactions.style.display = 'flex';
      }
      if (btnReviewStorySecondary) {
        btnReviewStorySecondary.style.display = 'inline-flex';
        if (reviewSessionEarnedBadges.length > 0) {
          btnReviewStorySecondary.className = 'btn-story-helper highlight-medal';
          btnReviewStorySecondary.innerHTML = `<span>✨</span> 去转新 3D 勋章 (${reviewSessionEarnedBadges.length}枚)`;
        } else {
          btnReviewStorySecondary.className = 'btn-story-helper';
          btnReviewStorySecondary.innerHTML = '<span>🏅</span> 看我的 3D 复盘勋章';
        }
      }
      if (btnReviewAutoPlay) {
        btnReviewAutoPlay.style.display = 'inline-flex';
      }
      if (!opts.silent) speakReviewStoryText('review_best', cheer, false);
    }

    renderReviewStoryDots();
    renderReviewChart();
    renderReviewItemsList(reviewCursor);
    updateCachedInfluence();
    updateScoreDisplay();
    drawBoard();

    if (isLastSlide && !opts.silent && typeof SoundEffects.playMagicSparkle === 'function') {
      SoundEffects.playMagicSparkle();
    }
  }

  // 小朋友在时光机模式下直接点击棋盘找魔法招
  function handleReviewMagicAttempt(gx, gy) {
    if (!reviewTryState || !reviewTryState.active || !reviewTryState.mistake) return;
    const ms = reviewTryState.mistake;
    if (!engine.testMove(gx, gy, BLACK).valid) {
      SoundEffects.playGentleError();
      if (petSpeech) petSpeech.textContent = '这里已经有棋子或不能落子哦，换个空位点点看！';
      return;
    }

    const accepted = Array.isArray(ms.acceptedMoves) && ms.acceptedMoves.length > 0
      ? ms.acceptedMoves
      : [{ x: ms.betterX, y: ms.betterY }];
    const isHit = accepted.some(m => m.x === gx && m.y === gy);

    if (isHit) {
      engine.play(gx, gy, BLACK);
      // 自动点亮势力光晕，让小朋友亲眼看见地盘变大了
      if (!isCaptureGameMode) {
        isRadarEnabled = true;
        syncSettingsToggles();
      }
      reviewTryState.active = false;
      reviewTryState.solved = true;
      reviewHighlight = { type: 'magic_solved', x: ms.x, y: ms.y, betterX: gx, betterY: gy };
      const isFirstSolveThisMove = !reviewSolvedMoves.has(ms.moveNum);
      reviewSolvedMoves.set(ms.moveNum, { x: gx, y: gy });

      if (typeof SoundEffects.playMagicSparkle === 'function') {
        SoundEffects.playMagicSparkle();
      } else {
        SoundEffects.playSuccess();
      }

      if (isFirstSolveThisMove && !isCaptureGameMode) {
        evaluateReviewArenaBadges({ completedReview: false, magicFoundDelta: 1, isPerfectReview: false });
      }

      const succ = ms.kidSuccess || `变魔术成功！这招让你的小庄园一下子多了约 ${ms.estGainMu || 4} 目！`;
      if (petSpeech) petSpeech.textContent = `🪄 ${succ}`;
      if (reviewStoryCard) {
        reviewStoryCard.className = 'review-story-card stage-magic solved';
        reviewStoryCard.innerHTML = `
          <span class="review-story-badge">🎉 亲手点亮魔法！+${ms.estGainMu || 4} 目</span>
          <h4 class="review-story-title">🪄 哇塞！变魔术成功啦！</h4>
          <p class="review-story-text">${succ}</p>
          <div class="review-story-tip-pill">🌟 已自动为你点亮地盘颜色，快看看庄园是不是变大了！</div>
        `;
      }
      if (btnReviewStoryPrimary) {
        btnReviewStoryPrimary.innerHTML = reviewStoryIndex + 1 < reviewStorySlides.length - 1
          ? '<span>🪄</span> 玩下一个魔法！'
          : '<span>🎁</span> 太棒了，去领贴纸和勋章！';
      }
      if (reviewStorySubactions) reviewStorySubactions.style.display = 'none';
      renderReviewStoryDots();
      updateCachedInfluence();
      updateScoreDisplay();
      drawBoard();
      speakReviewStoryText('review_best', succ, true);
    } else {
      reviewTryState.attempts += 1;
      reviewTryState.showHintRing = true;
      reviewHighlight = {
        type: 'magic_try',
        x: ms.x,
        y: ms.y,
        betterX: ms.betterX,
        betterY: ms.betterY,
        showHintRing: true
      };
      SoundEffects.playClick();
      const hint = ms.kidHint || '差点就找到宝藏啦！偷偷提示你：点棋盘上闪闪发光的金色圈圈 ✨ 试试！';
      if (petSpeech) petSpeech.textContent = `💡 ${hint}`;
      if (reviewStoryCard) {
        const tipEl = reviewStoryCard.querySelector('.review-story-tip-pill');
        if (tipEl) tipEl.textContent = `✨ ${hint}`;
      }
      drawBoard();
      speakReviewStoryText('hint_coach', hint, false);
    }
  }

  // 一键“让熊猫变给我看”动画演示魔法招
  function revealReviewMagicAnswer() {
    if (!reviewTryState || !reviewTryState.mistake) return;
    const ms = reviewTryState.mistake;
    if (engine.testMove(ms.betterX, ms.betterY, BLACK).valid) {
      engine.play(ms.betterX, ms.betterY, BLACK);
    }
    if (!isCaptureGameMode) {
      isRadarEnabled = true;
      syncSettingsToggles();
    }
    reviewTryState.active = false;
    reviewTryState.solved = true;
    reviewHighlight = { type: 'magic_solved', x: ms.x, y: ms.y, betterX: ms.betterX, betterY: ms.betterY };
    SoundEffects.playStone();
    if (typeof SoundEffects.playMagicSparkle === 'function') {
      SoundEffects.playMagicSparkle();
    }
    const demoText = `看！熊猫把棋子下在绿圈 🪄 这里，庄园瞬间多护住约 ${ms.estGainMu || 4} 目！下次你也试试这招哦！`;
    if (petSpeech) petSpeech.textContent = `🐼 ${demoText}`;
    if (reviewStoryCard) {
      reviewStoryCard.className = 'review-story-card stage-magic solved';
      reviewStoryCard.innerHTML = `
        <span class="review-story-badge">🐼 熊猫魔法示范</span>
        <h4 class="review-story-title">✨ 原来宝藏在这里！</h4>
        <p class="review-story-text">${demoText}</p>
      `;
    }
    if (btnReviewStoryPrimary) {
      btnReviewStoryPrimary.innerHTML = reviewStoryIndex + 1 < reviewStorySlides.length - 1
        ? '<span>🪄</span> 看下一个魔法！'
        : '<span>🎁</span> 去领贴纸和勋章！';
    }
    if (reviewStorySubactions) reviewStorySubactions.style.display = 'none';
    updateCachedInfluence();
    updateScoreDisplay();
    drawBoard();
    speakReviewStoryText('review_best', demoText, true);
  }

  // 🎬 棋局小电影：自动快进重温庄园成长过程
  function toggleReviewAutoPlay() {
    if (!isReviewMode || matchMoveLog.length === 0) return;
    if (reviewAutoPlayTimer) {
      stopReviewAutoPlay();
      return;
    }
    if (!isCaptureGameMode) {
      isRadarEnabled = true;
      syncSettingsToggles();
    }
    let playIdx = 1;
    if (btnReviewAutoPlay) btnReviewAutoPlay.innerHTML = '<span>⏸️</span> 暂停小电影';
    renderReviewStep(playIdx);
    reviewAutoPlayTimer = setInterval(() => {
      playIdx += 1;
      if (playIdx > matchMoveLog.length) {
        stopReviewAutoPlay();
        if (petSpeech) petSpeech.textContent = '🎬 棋局小电影播放完啦！你的小庄园一步步长大真好看！';
        return;
      }
      renderReviewStep(playIdx);
    }, 550);
  }

  // 局后“全盘深度复盘总结与互动精讲”单步跳转控制器（家长自由翻看区 & 小电影使用）
  function renderReviewStep(stepIdx) {
    if (!isReviewMode || matchMoveLog.length === 0) return;
    reviewCursor = Math.max(0, Math.min(stepIdx, matchMoveLog.length));
    reviewHighlight = null;
    reviewTryState = null;

    if (reviewCursor === 0) {
      engine.reset(matchMoveLog[0].boardBefore.length);
      petSpeech.textContent = `🔍 复盘第 0 手（开局前）—— 共 ${matchMoveLog.length} 手，点击【⏭️ 下一手】即可逐手翻看！`;
    } else {
      const entry = matchMoveLog[reviewCursor - 1];
      engine.loadBoard(entry.boardAfter, entry.color === BLACK ? WHITE : BLACK);
      engine.capturedStones = { ...(entry.capturedAfter || { 1: 0, 2: 0 }) };

      const hl = reviewData && (reviewData.highlights || []).find(h => h.moveNum === entry.moveNum);
      const ms = reviewData && (reviewData.mistakes || []).find(m => m.moveNum === entry.moveNum);
      const tp = reviewData && (reviewData.turningPoints || []).find(t => t.moveNum === entry.moveNum);

      if (ms) {
        reviewHighlight = {
          type: 'mistake',
          x: entry.x,
          y: entry.y,
          betterX: ms.betterX,
          betterY: ms.betterY
        };
        if (ms.lessonId) {
          renderSpeechWithLessonLink(`🔮 【${ms.magicTitle || ms.mistakeType}】${ms.explanation}`, ms.lessonId, `第${ms.lessonId}关技巧`, false);
        } else {
          petSpeech.textContent = `🔮 【${ms.magicTitle || ms.mistakeType}】${ms.explanation}`;
        }
      } else if (hl) {
        reviewHighlight = { type: 'best', x: entry.x, y: entry.y };
        if (hl.lessonId) {
          renderSpeechWithLessonLink(`🌟 【${hl.category}】${hl.explanation}`, hl.lessonId, hl.gainLabel, true);
        } else {
          petSpeech.textContent = `🌟 【${hl.category}】${hl.explanation}`;
        }
      } else if (tp) {
        reviewHighlight = { type: 'turning', x: entry.x, y: entry.y };
        petSpeech.textContent = `🎢 【精彩反转】${tp.explanation}`;
      } else {
        const who = entry.color === BLACK ? '⚫ 黑棋' : '⚪ 白棋';
        petSpeech.textContent = entry.isPass
          ? `🔍 复盘第 ${entry.moveNum}/${matchMoveLog.length} 手：${who} 停一手 (Pass)`
          : `🔍 复盘第 ${entry.moveNum}/${matchMoveLog.length} 手：${who} 落在 (${entry.x + 1}列·${entry.y + 1}行)`;
      }
    }

    renderReviewChart();
    renderReviewItemsList(reviewCursor);
    updateCachedInfluence();
    updateScoreDisplay();
    drawBoard();
  }

  function startMatchReview() {
    if (matchMoveLog.length === 0) return;
    clearAITimer();
    clearHint();
    stopReviewAutoPlay();
    isReviewMode = true;
    reviewSolvedMoves = new Map();
    reviewSessionCounted = false;
    reviewSessionEarnedBadges = [];
    reviewData = ai.analyzeMatchReview(matchMoveLog, isCaptureGameMode);
    userProgress.reviewUsedCount = (userProgress.reviewUsedCount || 0) + 1;
    awardSpecialBadge('小小复盘家');
    if (matchControls) matchControls.style.display = 'none';
    if (reviewControls) reviewControls.style.display = 'flex';
    // 默认收起“家长自由翻看”抽屉，确保小朋友只看到极简绘本 3 步故事卡
    if (reviewDetailDrawer) reviewDetailDrawer.style.display = 'none';
    if (btnToggleReviewDetail) btnToggleReviewDetail.setAttribute('aria-expanded', 'false');
    if (reviewDetailArrow) reviewDetailArrow.textContent = '▾';
    syncBodyModeClasses();
    resizeCanvas();

    if (petAvatar) petAvatar.textContent = '🐼';
    if (petName) petName.textContent = '熊猫时光机';
    if (petRank) petRank.textContent = '绘本复盘';

    // 家长抽屉默认也优先停在【🌟 高光】而非失误
    activeReviewTab = 'highlights';
    renderReviewReportSummary();

    reviewStorySlides = buildReviewStorySlides(reviewData, matchMoveLog);
    renderReviewStorySlide(0);
  }

  function exitMatchReview() {
    stopReviewAutoPlay();
    isReviewMode = false;
    reviewData = null;
    reviewHighlight = null;
    reviewTryState = null;
    reviewStorySlides = [];
    if (reviewControls) reviewControls.style.display = 'none';
    if (currentMode === 'match' && matchControls) {
      matchControls.style.display = 'flex';
      syncBodyModeClasses();
      resetMatch();
    }
  }

  // 对战重开
  function resetMatch() {
    clearAITimer();
    clearHint();
    clearFollowUpTimers();
    stopReviewAutoPlay();
    isReviewMode = false;
    reviewData = null;
    reviewHighlight = null;
    reviewTryState = null;
    reviewStorySlides = [];
    matchMoveLog = [];
    telescopeHotspots = [];
    telescopeUsesLeft = 2;
    expandRingCoord = null;
    minTerritoryDiff = 0;
    if (reviewControls) reviewControls.style.display = 'none';
    if (currentMode === 'match' && matchControls) matchControls.style.display = 'flex';
    syncBodyModeClasses();
    if (!isCaptureGameMode && isWeaponUnlocked('radar')) {
      isRadarEnabled = true;
    }
    syncSettingsToggles();
    if (btnModeTerritory) btnModeTerritory.classList.toggle('active', !isCaptureGameMode);
    if (btnModeCapture) btnModeCapture.classList.toggle('active', isCaptureGameMode);
    if (captureTargetRow) captureTargetRow.style.display = isCaptureGameMode ? 'flex' : 'none';
    if (selectOpponentRank) selectOpponentRank.value = String(ai.currentRankIndex);
    renderMatchWeaponsBar();
    usedTesujiInMatch.clear(); // 清空手筋去重记录
    const size = parseInt(selectBoardSize.value, 10);
    engine.reset(size);
    isAITurn = false;
    updateCachedInfluence();
    updateScoreDisplay();
    updatePetCard();
    const r = ai.getCurrentRank();
    petSpeech.textContent = isCaptureGameMode
      ? `新对局开始！你执 ⚫黑棋 先下，我（${r.animal}）执 ⚪白棋，率先吃满 ${targetCaptures} 子获胜！`
      : `🏰 庄园争夺战开始（对手：${r.name}）！你执 ⚫黑棋 先下，专注思考全盘吧！`;
    resetPlayerThinkTimer();
    startPlayerThinkTimer();
    resizeCanvas();
  }

  function initMatchView() {
    clearAITimer();
    clearHint();
    clearFollowUpTimers();
    hidePuzzleAnswer();
    currentMode = 'match';
    if (matchSettingsModal) matchSettingsModal.classList.remove('show');
    syncBodyModeClasses();
    if (petCard) petCard.classList.remove('mode-teach');
    if (academyStepPills) academyStepPills.style.display = 'none';
    if (btnStartPractice) btnStartPractice.style.display = 'none';
    if (answerRevealBox) answerRevealBox.style.display = 'none';
    if (scoreBox) scoreBox.style.display = 'flex';
    updatePetCard();
    resetMatch();
  }

  // ====== 7. 按钮与交互绑定 ======
  tabAcademy.onclick = () => {
    SoundEffects.playClick();
    VoiceNarrator.stop();
    clearAITimer();
    clearHint();
    clearFollowUpTimers();
    pausePlayerThinkTimer();
    tabAcademy.classList.add('active');
    tabMatch.classList.remove('active');
    tabBadges.classList.remove('active');
    viewAcademy.classList.add('active');
    viewBadges.classList.remove('active');
    gameLayout.style.display = '';
    if (scoreBox) scoreBox.style.display = 'none';
    academyControls.style.display = 'block';
    matchControls.style.display = 'none';
    if (reviewControls) reviewControls.style.display = 'none';
    stopReviewAutoPlay();
    isReviewMode = false;
    reviewHighlight = null;
    reviewTryState = null;
    if (matchSettingsModal) matchSettingsModal.classList.remove('show');
    currentMode = 'academy';
    syncBodyModeClasses();
    petAvatar.textContent = '🐼';
    petName.textContent = '熊猫师傅';
    petRank.textContent = '启蒙导师';
    loadPuzzle(currentPuzzleIndex);
    resizeCanvas();
  };

  tabMatch.onclick = () => {
    SoundEffects.playClick();
    VoiceNarrator.stop();
    clearAITimer();
    clearHint();
    clearFollowUpTimers();
    tabMatch.classList.add('active');
    tabAcademy.classList.remove('active');
    tabBadges.classList.remove('active');
    viewAcademy.classList.remove('active');
    viewBadges.classList.remove('active');
    gameLayout.style.display = '';
    if (scoreBox) scoreBox.style.display = 'flex';
    academyControls.style.display = 'none';
    matchControls.style.display = 'flex';
    if (btnStartPractice) btnStartPractice.style.display = 'none';
    if (answerRevealBox) answerRevealBox.style.display = 'none';
    initMatchView();
  };

  tabBadges.onclick = () => {
    SoundEffects.playClick();
    VoiceNarrator.stop();
    clearAITimer();
    clearHint();
    clearFollowUpTimers();
    pausePlayerThinkTimer();
    tabBadges.classList.add('active');
    tabAcademy.classList.remove('active');
    tabMatch.classList.remove('active');
    viewAcademy.classList.remove('active');
    viewBadges.classList.add('active');
    gameLayout.style.display = 'none';
    if (scoreBox) scoreBox.style.display = 'none';
    if (btnStartPractice) btnStartPractice.style.display = 'none';
    if (answerRevealBox) answerRevealBox.style.display = 'none';
    if (reviewControls) reviewControls.style.display = 'none';
    stopReviewAutoPlay();
    isReviewMode = false;
    reviewHighlight = null;
    reviewTryState = null;
    if (matchSettingsModal) matchSettingsModal.classList.remove('show');
    currentMode = 'badges';
    syncBodyModeClasses();
    renderBadges();
  };

  // 悔棋
  if (btnUndo) {
    btnUndo.onclick = () => {
      if (currentMode !== 'match' || isReviewMode || isAITurn) return;
      SoundEffects.playClick();
      clearAITimer();
      clearHint();
      // 撤回玩家和 AI 各一步
      engine.undo();
      engine.undo();
      if (matchMoveLog.length > 0) matchMoveLog.pop();
      if (matchMoveLog.length > 0) matchMoveLog.pop();
      updateCachedInfluence();
      drawBoard();
      updateScoreDisplay();
    };
  }

  // 重开局
  if (btnRestart) {
    btnRestart.onclick = () => {
      SoundEffects.playClick();
      clearAITimer();
      clearHint();
      resetMatch();
    };
  }

  // 虚手（停一手）
  if (btnPass) {
    btnPass.onclick = () => {
      if (currentMode !== 'match' || isReviewMode || isAITurn) return;
      SoundEffects.playClick();
      clearAITimer();
      clearHint();
      recordPlayerThinkMove();
      const prevBoard = engine.board.map(r => [...r]);
      engine.pass();
      const passEst = engine.estimateTerritory();
      matchMoveLog.push({
        moveNum: matchMoveLog.length + 1,
        color: BLACK,
        isPass: true,
        territoryDiff: passEst.blackScore - passEst.whiteScore,
        boardBefore: prevBoard,
        boardAfter: engine.board.map(r => [...r]),
        capturedAfter: { ...engine.capturedStones }
      });
      updateCachedInfluence();
      drawBoard();
      updateScoreDisplay();
      if (!checkGameEnd()) {
        isAITurn = true;
        aiTimer = setTimeout(() => {
          aiTimer = null;
          if (currentMode !== 'match' || engine.turn !== WHITE) {
            isAITurn = false;
            return;
          }
          aiMove();
        }, 520);
      }
    };
  }

  // 📋 结算复盘：支持对弈满 2 手后随时点目终局并进入全盘复盘精讲
  if (btnFinishAndReview) {
    btnFinishAndReview.onclick = () => {
      if (currentMode !== 'match' || isReviewMode) return;
      SoundEffects.playClick();
      if (matchMoveLog.length < 2) {
        if (turnBannerText) turnBannerText.textContent = "先至少下 2 手再结算复盘哦！";
        return;
      }
      clearAITimer();
      clearHint();
      if (isCaptureGameMode) {
        startMatchReview();
      } else {
        const est = engine.estimateTerritory();
        const playerWon = est.blackScore > est.whiteScore;
        handleGameOver(playerWon, `本局提前结算：黑棋 ${est.blackScore} 目 vs 白棋 ${est.whiteScore} 目`, { isEarlySettlement: true });
      }
    };
  }

  // 对手难度切换（默认 14K 小狐，可一键切到 18K/14K/10K/5K/1D）
  if (selectOpponentRank) {
    selectOpponentRank.onchange = (e) => {
      SoundEffects.playClick();
      const idx = parseInt(e.target.value, 10);
      if (!Number.isNaN(idx) && idx >= 0 && idx < RANKS.length) {
        ai.setRankIndex(idx);
        try { localStorage.setItem('kids_go_rank_idx', String(idx)); } catch (_) {}
        resetMatch();
      }
    };
  }

  // 打开/关闭居中浮层【⚙️ 对局设置】弹窗
  if (btnToggleMatchSettings && matchSettingsModal) {
    btnToggleMatchSettings.onclick = () => {
      SoundEffects.playClick();
      syncSettingsToggles();
      matchSettingsModal.classList.add('show');
    };
  }
  if (btnCloseMatchSettings && matchSettingsModal) {
    btnCloseMatchSettings.onclick = () => {
      SoundEffects.playClick();
      matchSettingsModal.classList.remove('show');
    };
    matchSettingsModal.addEventListener('click', (e) => {
      if (e.target === matchSettingsModal) {
        matchSettingsModal.classList.remove('show');
      }
    });
  }

  // 气数开关（主开关与对局设置弹窗双向同步）
  if (toggleLiberties) {
    toggleLiberties.onchange = (e) => {
      showLiberties = e.target.checked;
      syncSettingsToggles();
      drawBoard();
    };
  }
  if (matchToggleLiberties) {
    matchToggleLiberties.onchange = (e) => {
      showLiberties = e.target.checked;
      syncSettingsToggles();
      drawBoard();
    };
  }

  // 地盘与势力雷达开关（主开关与对局设置弹窗双向同步）
  if (toggleRadar) {
    toggleRadar.onchange = (e) => {
      isRadarEnabled = e.target.checked;
      syncSettingsToggles();
      updateCachedInfluence();
      drawBoard();
    };
  }
  if (matchToggleRadar) {
    matchToggleRadar.onchange = (e) => {
      isRadarEnabled = e.target.checked;
      syncSettingsToggles();
      updateCachedInfluence();
      drawBoard();
    };
  }

  // 声音开关
  toggleSound.onclick = () => {
    const isMuted = SoundEffects.toggleMute();
    toggleSound.textContent = isMuted ? '🔇' : '🔊';
  };

  // 棋盘大小选择
  selectBoardSize.onchange = () => {
    resetMatch();
  };

  // 对弈模式选择
  if (selectGameMode) {
    selectGameMode.onchange = (e) => {
      isCaptureGameMode = e.target.value === 'capture';
      targetCaptures = parseInt(selectGameMode.options[selectGameMode.selectedIndex].dataset.target || '5', 10);
      resetMatch();
    };
  }

  if (btnModeTerritory) {
    btnModeTerritory.onclick = () => {
      SoundEffects.playClick();
      isCaptureGameMode = false;
      if (selectGameMode) selectGameMode.value = 'territory';
      resetMatch();
    };
  }

  if (btnModeCapture) {
    btnModeCapture.onclick = () => {
      SoundEffects.playClick();
      isCaptureGameMode = true;
      if (selectGameMode) selectGameMode.value = 'capture';
      targetCaptures = parseInt((selectGameMode && selectGameMode.options[selectGameMode.selectedIndex].dataset.target) || '5', 10);
      resetMatch();
    };
  }

  if (btnTelescope) {
    btnTelescope.onclick = () => {
      SoundEffects.playClick();
      if (!isWeaponUnlocked('telescope')) {
        const msg = "🔒 集齐25枚勋章或31~40关过5关解锁【🔭 大场望远镜】";
        if (turnBannerText) turnBannerText.textContent = msg;
        petSpeech.textContent = msg;
        return;
      }
      if (telescopeUsesLeft <= 0) {
        const msg = "🔭 本局望远镜次数已用完，自己判断全盘吧！";
        if (turnBannerText) turnBannerText.textContent = msg;
        petSpeech.textContent = msg;
        return;
      }
      const spots = ai.getStrategicHotspots(engine, BLACK, 3);
      if (spots.length > 0) {
        telescopeUsesLeft--;
        telescopeHotspots = spots;
        drawBoard();
        renderMatchWeaponsBar();
        const names = spots.map((s, idx) => `${idx + 1}.(${s.x + 1}列·${s.y + 1}行)[${s.tag}]`).join('、');
        if (turnBannerText) turnBannerText.textContent = `🔭 已标出全盘最值钱 3 处！`;
        petSpeech.textContent = `🔭 大场望远镜已锁定全盘最值钱 3 处战略热区：${names}，快比较一下下哪里最赚！`;
      }
    };
  }

  // 导师卡片右上角【🎯 动手闯关 / 📖 图解1 / 📖 图解2】分段胶囊与右侧【看原理图解】大按钮绑定
  if (btnTabPractice) {
    btnTabPractice.onclick = () => {
      SoundEffects.playClick();
      startPracticePhase();
    };
  }

  if (btnTabTeach1) {
    btnTabTeach1.onclick = () => {
      SoundEffects.playClick();
      startTeachingPhase(0);
    };
  }

  if (btnTabTeach2) {
    btnTabTeach2.onclick = () => {
      SoundEffects.playClick();
      startTeachingPhase(1);
    };
  }

  if (btnReplayTeach) {
    btnReplayTeach.onclick = () => {
      SoundEffects.playClick();
      const puzzle = PUZZLE_LEVELS[currentPuzzleIndex];
      const steps = puzzle.teachingSteps || [];
      if (academySubMode === 'practice') {
        startTeachingPhase(0);
      } else if (currentTeachStepIndex < steps.length - 1) {
        startTeachingPhase(currentTeachStepIndex + 1);
      } else {
        startPracticePhase();
      }
    };
  }

  // 阶段切换按钮（启蒙初级 vs 进阶中级）
  if (btnStageBeginner) {
    btnStageBeginner.onclick = () => {
      SoundEffects.playClick();
      switchStage('beginner');
    };
  }

  if (btnStageIntermediate) {
    btnStageIntermediate.onclick = () => {
      SoundEffects.playClick();
      switchStage('intermediate');
    };
  }

  if (btnStageAdvanced) {
    btnStageAdvanced.onclick = () => {
      SoundEffects.playClick();
      switchStage('advanced');
    };
  }

  if (btnStageMaster) {
    btnStageMaster.onclick = () => {
      SoundEffects.playClick();
      switchStage('master');
    };
  }

  if (btnStageCombo) {
    btnStageCombo.onclick = () => {
      SoundEffects.playClick();
      switchStage('combo');
    };
  }

  if (btnStageTerritory) {
    btnStageTerritory.onclick = () => {
      SoundEffects.playClick();
      switchStage('territory');
    };
  }

  if (btnTabMistakes) {
    btnTabMistakes.onclick = () => {
      SoundEffects.playClick();
      activeReviewTab = 'mistakes';
      renderReviewItemsList(reviewCursor);
    };
  }

  // 绘本 3 步故事：唯一超大主按钮
  if (btnReviewStoryPrimary) {
    btnReviewStoryPrimary.onclick = () => {
      if (!isReviewMode || reviewStorySlides.length === 0) return;
      SoundEffects.playClick();
      const slide = reviewStorySlides[reviewStoryIndex];
      if (slide && slide.kind === 'magic' && reviewTryState && reviewTryState.active && !reviewTryState.solved) {
        revealReviewMagicAnswer();
        return;
      }
      if (reviewStoryIndex < reviewStorySlides.length - 1) {
        renderReviewStorySlide(reviewStoryIndex + 1);
      } else {
        exitMatchReview();
      }
    };
  }

  // 绘本故事温柔辅助按钮（第2站跳过 / 第3站跳转 3D 复盘勋章馆）
  if (btnReviewStorySecondary) {
    btnReviewStorySecondary.onclick = () => {
      if (!isReviewMode || reviewStorySlides.length === 0) return;
      SoundEffects.playClick();
      const slide = reviewStorySlides[reviewStoryIndex];
      if (slide && slide.kind === 'magic') {
        renderReviewStorySlide(reviewStoryIndex + 1);
      } else if (slide && slide.kind === 'reward') {
        stopReviewAutoPlay();
        const highlightId = reviewSessionEarnedBadges.length > 0
          ? reviewSessionEarnedBadges[reviewSessionEarnedBadges.length - 1].id
          : 'arena_review_1';
        pendingHighlightArenaBadgeId = highlightId;
        currentBadgeCategory = 'arena';
        currentArenaSubFilter = 'review';
        isReviewMode = false;
        reviewTryState = null;
        if (reviewControls) reviewControls.style.display = 'none';
        if (tabBadges) tabBadges.click();
      }
    };
  }

  // 一键重听当前故事页语音
  if (btnReviewSpeakAgain) {
    btnReviewSpeakAgain.onclick = () => {
      SoundEffects.playClick();
      if (reviewLastSpeechText) {
        speakReviewStoryText(reviewLastSpeechClip, reviewLastSpeechText, true);
      }
    };
  }

  // 🎬 棋局小电影按钮
  if (btnReviewAutoPlay) {
    btnReviewAutoPlay.onclick = () => {
      SoundEffects.playClick();
      toggleReviewAutoPlay();
    };
  }

  // 🔎 家长自由翻看每一步折叠抽屉切换
  if (btnToggleReviewDetail && reviewDetailDrawer) {
    btnToggleReviewDetail.onclick = () => {
      SoundEffects.playClick();
      const isOpen = reviewDetailDrawer.style.display !== 'none';
      reviewDetailDrawer.style.display = isOpen ? 'none' : 'flex';
      btnToggleReviewDetail.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
      if (reviewDetailArrow) reviewDetailArrow.textContent = isOpen ? '▾' : '▴';
    };
  }

  if (btnTabHighlights) {
    btnTabHighlights.onclick = () => {
      SoundEffects.playClick();
      activeReviewTab = 'highlights';
      renderReviewItemsList(reviewCursor);
    };
  }

  if (btnTabTurning) {
    btnTabTurning.onclick = () => {
      SoundEffects.playClick();
      activeReviewTab = 'turning';
      renderReviewItemsList(reviewCursor);
    };
  }

  if (btnStageDaily) {
    btnStageDaily.onclick = () => {
      SoundEffects.playClick();
      switchStage('daily');
    };
  }

  if (btnStageWrong) {
    btnStageWrong.onclick = () => {
      SoundEffects.playClick();
      switchStage('wrong');
    };
  }

  if (btnReviewPrev) {
    btnReviewPrev.onclick = () => {
      SoundEffects.playClick();
      renderReviewStep(reviewCursor - 1);
    };
  }

  if (btnReviewNext) {
    btnReviewNext.onclick = () => {
      SoundEffects.playClick();
      renderReviewStep(reviewCursor + 1);
    };
  }

  if (btnExitReview) {
    btnExitReview.onclick = () => {
      SoundEffects.playClick();
      exitMatchReview();
    };
  }

  if (btnStartPractice) {
    btnStartPractice.onclick = () => {
      SoundEffects.playClick();
      startPracticePhase();
    };
  }

  // 显示/隐藏本题标准答案按钮
  if (btnShowAnswer) {
    btnShowAnswer.onclick = () => {
      togglePuzzleAnswer();
    };
  }

  if (btnAutoPlayAnswer) {
    btnAutoPlayAnswer.onclick = () => {
      autoPlayPuzzleAnswer();
    };
  }

  // 闯关重置本题（重置当前练习盘面）
  btnResetPuzzle.onclick = () => {
    SoundEffects.playClick();
    startPracticePhase();
  };

  // 闯关下一题
  btnNextPuzzle.onclick = () => {
    SoundEffects.playClick();
    if (currentPuzzleIndex < PUZZLE_LEVELS.length - 1) {
      loadPuzzle(currentPuzzleIndex + 1);
    }
  };

  // 播报当前状态的微软 Neural 语音（根据当前处于答案解析、图解步骤或闯关读题自动匹配预置高清音频）
  function speakCurrentAcademyState(isManual = true) {
    const puzzle = PUZZLE_LEVELS[currentPuzzleIndex];
    if (!puzzle) return;
    if (showPuzzleAnswer) {
      VoiceNarrator.speakAnswer(puzzle.id, puzzle.answerSpeech || puzzle.successMsg, isManual);
    } else if (academySubMode === 'teach' && puzzle.teachingSteps && puzzle.teachingSteps[currentTeachStepIndex]) {
      const step = puzzle.teachingSteps[currentTeachStepIndex];
      VoiceNarrator.speakTeach(puzzle.id, currentTeachStepIndex, step.voice || step.text, isManual);
    } else {
      VoiceNarrator.speakPuzzle(puzzle.id, puzzle.voiceTip || puzzle.tip, isManual);
    }
  }

  // 听师傅讲课/读题按钮 (专门为不识字的小朋友设计，手动点击始终朗读，不被自动朗读开关屏蔽)
  if (btnSpeakInstruction) {
    btnSpeakInstruction.onclick = () => {
      SoundEffects.playClick();
      speakCurrentAcademyState(true);
    };
  }

  // 配音角色音色切换（立即用新音色试听当前教学图解、答案或关卡题目）
  if (selectVoicePack) {
    selectVoicePack.onchange = (e) => {
      SoundEffects.playClick();
      VoiceNarrator.setVoicePack(e.target.value);
      speakCurrentAcademyState(true);
    };
  }

  // 语音自动朗读开关
  if (toggleVoice) {
    toggleVoice.onclick = () => {
      const enabled = VoiceNarrator.toggle();
      toggleVoice.textContent = enabled ? '🗣️' : '🤐';
      toggleVoice.title = enabled ? '自动语音朗读：已开启' : '自动语音朗读：已关闭';
    };
  }

  // 专为异地长辈设计的「📲 放到桌面」大字傻瓜式图文引导
  const isStandaloneApp =
    window.navigator.standalone === true ||
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);

  if (btnInstallGuide) {
    if (isStandaloneApp) {
      btnInstallGuide.style.display = 'none';
    } else {
      btnInstallGuide.onclick = () => {
        SoundEffects.playClick();
        const isWeChat = /MicroMessenger/i.test(navigator.userAgent || '');
        if (installGuideSteps) {
          if (isWeChat) {
            installGuideSteps.innerHTML = `
              <div class="install-step-item">
                <span class="install-step-num">1</span>
                <div>请点击微信右上角的 <strong>【···】三个点</strong> 按钮</div>
              </div>
              <div class="install-step-item">
                <span class="install-step-num">2</span>
                <div>选择 <strong>【🧭 在默认浏览器(Safari)中打开】</strong></div>
              </div>
              <div class="install-step-item">
                <span class="install-step-num">3</span>
                <div>在浏览器右上角点 <strong>【分享按钮 ⎋】➔【➕ 添加到主屏幕】</strong>，桌面上就有【🐼 萌宝围棋】图标啦！</div>
              </div>
            `;
          } else {
            installGuideSteps.innerHTML = `
              <div class="install-step-item">
                <span class="install-step-num">1</span>
                <div>点击屏幕右上角的 <strong>【分享按钮 ⎋（带向上箭头的方框）】</strong></div>
              </div>
              <div class="install-step-item">
                <span class="install-step-num">2</span>
                <div>在弹出菜单往下滑，点击 <strong>【➕ 添加到主屏幕】</strong>，再点右上角 <strong>【添加】</strong> 即可！</div>
              </div>
            `;
          }
        }
        if (installGuideModal) {
          installGuideModal.classList.add('show');
        }
      };
    }
  }

  if (btnCloseInstallGuide && installGuideModal) {
    btnCloseInstallGuide.onclick = () => {
      SoundEffects.playClick();
      installGuideModal.classList.remove('show');
    };
  }

  // 勋章馆分类导航切换
  if (badgeCategoryTabs && typeof badgeCategoryTabs.querySelectorAll === 'function') {
    badgeCategoryTabs.querySelectorAll('.badge-cat-tab').forEach(btn => {
      btn.onclick = () => {
        SoundEffects.playClick();
        const cat = btn.dataset && btn.dataset.cat ? btn.dataset.cat : 'all';
        currentBadgeCategory = cat;
        syncBadgeCategoryVisibility();
      };
    });
  }

  // 围地竞技场 5 维子筛选胶囊切换
  if (arenaSubFilterBar && typeof arenaSubFilterBar.querySelectorAll === 'function') {
    arenaSubFilterBar.querySelectorAll('.arena-sub-pill').forEach(btn => {
      btn.onclick = () => {
        SoundEffects.playClick();
        const dim = btn.dataset && btn.dataset.dim ? btn.dataset.dim : 'all';
        currentArenaSubFilter = dim;
        renderBadges();
      };
    });
  }

  // 快捷跳转【⚔️ 去下围地竞技场】
  if (btnGoTerritoryArena) {
    btnGoTerritoryArena.onclick = () => {
      SoundEffects.playClick();
      isCaptureGameMode = false;
      if (selectGameMode) selectGameMode.value = 'territory';
      tabMatch.click();
    };
  }

  // 3D 荣誉鉴赏台交互
  if (btnInspectSpin && inspectMedallionStage) {
    btnInspectSpin.onclick = () => {
      const meta = currentInspectBadgeMeta || {};
      triggerBadgeSpin(inspectMedallionStage, {
        unlocked: true,
        tierClass: meta.tierClass || 'tier-legendary',
        comboKey: `inspect_${meta.comboKey || 'default'}`,
        isLarge: true
      });
    };
  }
  if (btnCloseInspectModal && badgeInspectModal) {
    btnCloseInspectModal.onclick = () => {
      SoundEffects.playClick();
      badgeInspectModal.classList.remove('show');
    };
  }
  if (badgeInspectModal) {
    badgeInspectModal.onclick = (e) => {
      if (e && e.target === badgeInspectModal) {
        badgeInspectModal.classList.remove('show');
      }
    };
  }

  // ====== 8. 初始化执行 ======
  renderBadges();
  renderLevelChips();
  loadPuzzle(0, true);

  // iPad 微信 / Safari 首次触摸自动解锁语音（解决苹果系统禁止网页未点击自动出声的问题）
  let firstTouchUnlocked = false;
  const unlockVoiceOnFirstTouch = (e) => {
    if (firstTouchUnlocked) return;
    firstTouchUnlocked = true;
    const target = e.target;
    const clickedVoiceControl =
      target &&
      (target.closest('#btnSpeakInstruction') ||
       target.closest('#selectVoicePack') ||
       target.closest('#toggleVoice'));
    if (!clickedVoiceControl && currentMode === 'academy' && VoiceNarrator.isEnabled() && !VoiceNarrator.isSpeakingNow()) {
      speakCurrentAcademyState(false);
    }
  };
  window.addEventListener('pointerdown', unlockVoiceOnFirstTouch, { once: true });

  // ====== 9. iPad / PWA 离线运行 Service Worker 注册 ======
  if (
    'serviceWorker' in navigator &&
    !window.IS_STANDALONE_HTML &&
    (window.location.protocol === 'http:' || window.location.protocol === 'https:')
  ) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js')
        .then(reg => {
          console.log('[PWA] Service Worker 离线引擎就绪:', reg.scope);
        })
        .catch(err => {
          console.warn('[PWA] Service Worker 注册提示:', err);
        });
    });
  }
});
