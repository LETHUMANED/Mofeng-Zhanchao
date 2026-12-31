(() => {
  'use strict';

  const GAME_VERSION = '0.8.1';
  const ASSASSIN_SLASH_RADIUS = 101.78;
  const PX_PER_UNIT = 37.7952755906 / 10;
const SAVE_SLOTS_KEY='mfzc_v040_saves',SETTINGS_KEY='mofeng_dungeon_settings_v1';
  const MAX_PLAYER_LEVEL = 50;
  const MAX_STASH_SLOTS = 64;
  const FONT_JH = 'JianghuPixel, KaiTi, serif';

  const canvas = document.getElementById('gameCanvas');
  const stage=document.getElementById('worldStage');
  const ctx=stage.getContext('2d',{alpha:false}),hudCtx=canvas.getContext('2d');
  const miniCanvas = document.getElementById('minimapCanvas');
  const miniCtx = miniCanvas.getContext('2d');
  const worldMapCanvas = document.getElementById('worldMapCanvas');
  const wmCtx = worldMapCanvas.getContext('2d');

  // --- DOM Refs ---
  const rotatePrompt = document.getElementById('rotatePrompt');
  const hudTop = document.getElementById('hudTop');
  const hpFill = document.getElementById('hpFill');
  const hpText = document.getElementById('hpText');
  const xpFill = document.getElementById('xpFill');
  const xpText = document.getElementById('xpText');
  const hudLevelBadge = document.getElementById('hudLevelBadge');
  const hudCopperText = document.getElementById('hudCopperText');
  const shieldRow = document.getElementById('shieldRow');
  const shFill = document.getElementById('shFill');
  const shText = document.getElementById('shText');
  const classBadge = document.getElementById('classBadge');
  const weaponNameEl = document.getElementById('weaponName');
  const regenHudEl = document.getElementById('regenHud');
  const skillStrip = document.getElementById('skillStrip');
  const roomTitle = document.getElementById('roomTitle');
  const roomSub = document.getElementById('roomSub');
  const waveBanner = document.getElementById('waveBanner');

  const bossHudBar = document.getElementById('bossHudBar');
  const bossHudName = document.getElementById('bossHudName');
  const bossHudHpNum = document.getElementById('bossHudHpNum');
  const bossHudFill = document.getElementById('bossHudFill');
  const bossHudTrail = document.getElementById('bossHudTrail');

  const btnInteract = document.getElementById('btnInteract');
  const btnLeaveStage = document.getElementById('btnLeaveStage');
  const stealthVignette = document.getElementById('stealthVignette');
  const btnEquip = document.getElementById('btnEquip');
  const btnPotion = document.getElementById('btnPotion');
  const potionCountBadge = document.getElementById('potionCountBadge');
  const potionSubText = document.getElementById('potionSubText');
  const btnStealth = document.getElementById('btnStealth');
  const assassinControls = document.getElementById('assassinControls');
  const btnAssassinAtk = document.getElementById('btnAssassinAtk');
  const warriorControls = document.getElementById('warriorControls');
  const btnWarriorDef = document.getElementById('btnWarriorDef');
  const btnWarriorAtk = document.getElementById('btnWarriorAtk');

  const startOverlay = document.getElementById('startOverlay');
  const saveOverlay = document.getElementById('saveOverlay');
  const saveOverlayTitle = document.getElementById('saveOverlayTitle');
  const saveOverlaySub = document.getElementById('saveOverlaySub');
  const saveGrid = document.getElementById('saveGrid');
  const classOverlay = document.getElementById('classOverlay');
  const classGrid = document.getElementById('classGrid');
  // removed runDiffGroup
  const mapOverlay = document.getElementById('mapOverlay');
  const mapSaveInfo = document.getElementById('mapSaveInfo');
  const mapCopperText = document.getElementById('mapCopperText');
  const mapBottomHint = document.getElementById('mapBottomHint');
  const jianghuTransition = document.getElementById('jianghuTransition');
  const jhSeal = document.getElementById('jhSeal');
  const jhTitle = document.getElementById('jhTitle');
  const jhSub = document.getElementById('jhSub');

  const tutorialOverlay = document.getElementById('tutorialOverlay');
  const changelogOverlay = document.getElementById('changelogOverlay');
  const settingsOverlay = document.getElementById('settingsOverlay');

  const equipOverlay = document.getElementById('equipOverlay');
  const equipHeroMeta = document.getElementById('equipHeroMeta');
  const equipCopperText = document.getElementById('equipCopperText');
  const equipBagCount = document.getElementById('equipBagCount');
  const equipEquippedGrid = document.getElementById('equipEquippedGrid');
  const equipDetailBox = document.getElementById('equipDetailBox');

  const equipStashGrid = document.getElementById('equipStashGrid');
  const equipUpgradeOverlay = document.getElementById('equipUpgradeOverlay');
  const forgeHeroMeta = document.getElementById('forgeHeroMeta');
  const forgeCopperText = document.getElementById('forgeCopperText');
  const forgeEquippedGrid = document.getElementById('forgeEquippedGrid');
  const forgeTargetPanel = document.getElementById('forgeTargetPanel');
  const forgeStashGrid = document.getElementById('forgeStashGrid');
  const charStatsOverlay = document.getElementById('charStatsOverlay');
  const charStatsHeader = document.getElementById('charStatsHeader');
  const charStatsGrid = document.getElementById('charStatsGrid');
  const pauseOverlay = document.getElementById('pauseOverlay');
  const pauseStats = document.getElementById('pauseStats');
  const gameOverOverlay = document.getElementById('gameOverOverlay');
  const gameOverSub = document.getElementById('gameOverSub');
  const gameOverStats = document.getElementById('gameOverStats');

  const coopOverlay = document.getElementById('coopOverlay');

  const btnSpeed = document.getElementById('btnSpeed');
  const btnMute = document.getElementById('btnMute');
  const titleSeal = document.getElementById('titleSeal');

  // --- 5 Ink-Wash Mountains Mapped to Embedded World Map Artwork ---
  const worldMapBgImg = document.getElementById('worldMapBgImg');

  const MOUNTAINS = [
    {
      id: 0, name: '青岚竹峰', seal: '岚', subtitle: '翠竹飞瀑，持锋入阵',
      layers: 3, playable: true, minLv: 1,
      u: 0.84, v: 0.67, labelU: 0.72, labelV: 0.56, accent: '#2c6e5b',
      theme: { kind: 'bamboo', floor0: '#e2efe4', floor1: '#c6decb', wall: '#182b22', pattern: 'rgba(22, 101, 52, 0.14)', rug0: 'rgba(22, 101, 52, 0.14)', rug1: 'rgba(22, 101, 52, 0.04)', trim: 'rgba(52, 211, 153, 0.36)', lantern: '#10b981' },
      poly: [
        [0.84, 0.44], [0.89, 0.50], [0.92, 0.57], [0.99, 0.64], [0.99, 0.99],
        [0.52, 0.99], [0.58, 0.87], [0.64, 0.78], [0.71, 0.75], [0.70, 0.63],
        [0.75, 0.57], [0.80, 0.50]
      ],
      layerTitles: ['竹径山门', '翠微古寨', '青岚绝顶'],
      bossNames: ['青岚大殿', '虎踞金殿', '竹林剑坪']
    },
    {
      id: 1, name: '寒霜雪堡', seal: '霜', subtitle: '孤雪雄关，寒刃凌风',
      layers: 3, playable: true, minLv: 10,
      u: 0.17, v: 0.68, labelU: 0.30, labelV: 0.57, accent: '#3b82f6',
      theme: { kind: 'frost', floor0: '#e4eff7', floor1: '#c4d8e8', wall: '#182536', pattern: 'rgba(3, 105, 161, 0.15)', rug0: 'rgba(14, 165, 233, 0.14)', rug1: 'rgba(14, 165, 233, 0.04)', trim: 'rgba(125, 211, 252, 0.45)', lantern: '#38bdf8' },
      poly: [
        [0.12, 0.42], [0.19, 0.51], [0.23, 0.59], [0.28, 0.65], [0.35, 0.72],
        [0.42, 0.78], [0.39, 0.99], [0.00, 0.99], [0.00, 0.61], [0.06, 0.52]
      ],
      layerTitles: ['雪阶外城', '寒关内垒', '冰峰极顶'],
      bossNames: ['雪岭校场', '玄冰戍堡', '雪山断崖']
    },
    {
      id: 2, name: '紫云古刹', seal: '紫', subtitle: '紫雾缭绕，古刹藏锋',
      layers: 3, playable: true, minLv: 20,
      u: 0.21, v: 0.27, labelU: 0.118, labelV: 0.24, accent: '#9333ea',
      theme: { kind: 'temple', floor0: '#ece4f4', floor1: '#d3c4e3', wall: '#281836', pattern: 'rgba(107, 33, 168, 0.14)', rug0: 'rgba(147, 51, 234, 0.14)', rug1: 'rgba(147, 51, 234, 0.04)', trim: 'rgba(192, 132, 252, 0.42)', lantern: '#c084fc' },
      poly: [
        [0.21, 0.06], [0.25, 0.14], [0.29, 0.20], [0.35, 0.28], [0.34, 0.39],
        [0.30, 0.48], [0.19, 0.45], [0.11, 0.39], [0.06, 0.34], [0.10, 0.23], [0.16, 0.13]
      ],
      layerTitles: ['山门牌坊', '紫云大殿', '后崖禅院'],
      bossNames: ['紫云禅殿', '罗汉戒堂', '古寺大殿']
    },
    {
      id: 3, name: '断剑孤崖', seal: '剑', subtitle: '巨剑镇峰，铁索凌空',
      layers: 3, playable: true, minLv: 30,
      u: 0.81, v: 0.24, labelU: 0.69, labelV: 0.14, accent: '#d97706',
      theme: { kind: 'cliff', floor0: '#f1e7d0', floor1: '#dac69c', wall: '#2e2214', pattern: 'rgba(146, 64, 14, 0.15)', rug0: 'rgba(217, 119, 6, 0.14)', rug1: 'rgba(217, 119, 6, 0.04)', trim: 'rgba(251, 191, 36, 0.44)', lantern: '#f59e0b' },
      poly: [
        [0.80, 0.06], [0.87, 0.10], [0.90, 0.20], [0.89, 0.36], [0.83, 0.41],
        [0.77, 0.45], [0.75, 0.34], [0.74, 0.21], [0.75, 0.13]
      ],
      layerTitles: ['悬索古道', '孤崖剑阁', '天剑绝巅'],
      bossNames: ['孤崖演剑台', '断锋剑冢', '问剑台']
    },
    {
      id: 4, name: '赤霄圣殿', seal: '霄', subtitle: '朱墙九塔，万刃归宗',
      layers: 3, playable: true, minLv: 40,
      u: 0.51, v: 0.45, labelU: 0.40, labelV: 0.16, accent: '#b91c1c',
      theme: { kind: 'palace', floor0: '#f3e1d6', floor1: '#ddbeb0', wall: '#331518', pattern: 'rgba(153, 27, 27, 0.15)', rug0: 'rgba(185, 28, 28, 0.16)', rug1: 'rgba(185, 28, 28, 0.05)', trim: 'rgba(253, 224, 71, 0.48)', lantern: '#ef4444' },
      poly: [
        [0.55, 0.10], [0.62, 0.17], [0.66, 0.29], [0.70, 0.47], [0.70, 0.57],
        [0.64, 0.67], [0.57, 0.77], [0.49, 0.84], [0.41, 0.74], [0.33, 0.66],
        [0.30, 0.57], [0.36, 0.41], [0.41, 0.31], [0.43, 0.21], [0.49, 0.22]
      ],
      layerTitles: ['飞瀑正阶', '赤霄主殿', '七层镇魔塔'],
      bossNames: ['赤霄金銮', '丹霄殿', '焚天教总坛']
    }
  ];

  // 江湖三侠

  const CLASSES = {
    warrior: {
      id: 'warrior', char: '锋', name: '重锋', color: '#1b1917',
      hp: 85, moveSpeed: 140, dmgBase: 5, fireRate: 1.12, critChance: 0.05, dmgTakenMult: 1.0, defense: 0, hpRegen: 0,
      weaponType: 'greatsword',
      weapons: ['玄铁重剑', '赤炎巨刃', '镇岳圣剑', '开天诛神'],
      desc: '重剑侠客 · 点按重劈，长按1秒旋斩。举盾后0.2秒内挡住正面攻击，自动施展「震岳盾反」。',

    },
    assassin: {
      id: 'assassin', char: '影', name: '无影', color: '#4b4641',
      hp: 50, moveSpeed: 150, dmgBase: 9, fireRate: 1 / 0.91, critChance: 0.08, dmgTakenMult: 1.0, defense: 0, hpRegen: 0,
      weaponType: 'katana',
      weapons: ['夜樱太刀', '紫电妖刀', '绯樱绝影', '天照·阎魔'],
desc:'背刺回影息，收鞘0.8秒发动一闪。残影模仿斩击。',

    },
    lancer: {
      id:'lancer',char:'鸿',name:'惊鸿',color:'#775046',hp:72,moveSpeed:145,dmgBase:7,fireRate:1/.78,
      critChance:.08,dmgTakenMult:1,defense:0,hpRegen:0,weaponType:'spear',
      weapons:['白蜡枪','流云','龙胆','九霄盘龙枪'],
desc:'枪尖命中积势，游身后普攻变招。六势精准蓄力触发惊龙破。'
    }
  };

  const CHAT_PAIRS = [
    ['今日山风甚紧…', '听说山下有刀客闯关'],
    ['莫偷懒，将军巡查呢', '放心，这山门固若金汤'],
    ['你听见竹林响了吗？', '多半是野风罢了'],
    ['昨晚喝的烧刀子真烈', '小声点，别让上面听见'],
    ['盾牌手今天又走得慢', '重甲嘛，正面谁砍得动'],
    ['等换班去山脚吃碗面', '算我一份，加两块酱肉']
  ];

  // =========================================================================
  // 武器与通用护甲
  // =========================================================================
  const STAR_META = {
    1: { star: 1, reqLv: 1,  label: '1★', color: '#e7e5e4', border: '#a8a29e', bg: 'rgba(168,162,158,0.18)', glow: 'rgba(214,211,209,0.45)' },
    2: { star: 2, reqLv: 10, label: '2★', color: '#4ade80', border: '#22c55e', bg: 'rgba(74,222,128,0.16)',  glow: 'rgba(34,197,94,0.55)' },
    3: { star: 3, reqLv: 20, label: '3★', color: '#38bdf8', border: '#0ea5e9', bg: 'rgba(56,189,248,0.18)',  glow: 'rgba(14,165,233,0.62)' },
    4: { star: 4, reqLv: 30, label: '4★', color: '#c084fc', border: '#a855f7', bg: 'rgba(192,132,252,0.20)', glow: 'rgba(168,85,247,0.72)' },
    5: { star: 5, reqLv: 40, label: '5★', color: '#fbbf24', border: '#f59e0b', bg: 'rgba(251,191,36,0.24)',  glow: 'rgba(245,158,11,0.85)' }
  };

  const DEFAULT_WEAPON_ID = { lancer:'sp_0', warrior: 'gs_1_xuantie', assassin: 'kt_1_yeying' };

  const ALL_ITEMS_LIST = [
    // --- Greatswords (重剑战士专属 · 14 种: 2 / 3 / 3 / 4 / 2) ---
    { id: 'gs_1_xuantie',   slot: 'weapon', classId: 'warrior', weaponType: 'greatsword', star: 1, reqLv: 1,  name: '玄铁重剑',   dmg: 5,  style: '',         desc: '哑黑玄铁阔刃，铜护手', vfx: '#1c1917', vfx2: '#d97706', art: { shape: 'broad',       c1: '#3f3f46', c2: '#a1a1aa', guard: '#b45309', gem: '#fbbf24' } },
    { id: 'gs_1_qinggang',  slot: 'weapon', classId: 'warrior', weaponType: 'greatsword', star: 1, reqLv: 1,  name: '青钢斩铁剑', dmg: 7,  style: '',         desc: '灰青精钢直刃，铁脊宽背', vfx: '#475569', vfx2: '#e2e8f0', art: { shape: 'straight',    c1: '#64748b', c2: '#e2e8f0', guard: '#334155', gem: '#94a3b8' } },
    { id: 'gs_2_hanshuang', slot: 'weapon', classId: 'warrior', weaponType: 'greatsword', star: 2, reqLv: 10, name: '寒霜重剑',   dmg: 11, style: '',         desc: '冰蓝淬寒钢，雪纹剑格', vfx: '#0284c7', vfx2: '#bae6fd', art: { shape: 'frost',       c1: '#38bdf8', c2: '#e0f2fe', guard: '#0369a1', gem: '#f0f9ff' } },
    { id: 'gs_2_huben',     slot: 'weapon', classId: 'warrior', weaponType: 'greatsword', star: 2, reqLv: 10, name: '虎贲铜脊剑', dmg: 13, style: '',         desc: '古铜包铁虎首格，锯齿重背', vfx: '#b45309', vfx2: '#fcd34d', art: { shape: 'serrated',    c1: '#a16207', c2: '#fde68a', guard: '#92400e', gem: '#f59e0b' } },
    { id: 'gs_2_mozhu',     slot: 'weapon', classId: 'warrior', weaponType: 'greatsword', star: 2, reqLv: 10, name: '墨竹陨铁刃', dmg: 15, style: '',         desc: '乌墨竹节剑柄，墨玉嵌石', vfx: '#047857', vfx2: '#6ee7b7', art: { shape: 'bamboo',      c1: '#1e293b', c2: '#34d399', guard: '#065f46', gem: '#6ee7b7' } },
    { id: 'gs_3_chiyan',    slot: 'weapon', classId: 'warrior', weaponType: 'greatsword', star: 3, reqLv: 20, name: '赤炎巨刃',   dmg: 21, style: '',         desc: '赤铜熔岩宽刃，火焰护手', vfx: '#dc2626', vfx2: '#fb923c', art: { shape: 'flame',       c1: '#dc2626', c2: '#fef08a', guard: '#991b1b', gem: '#fb923c' } },
    { id: 'gs_3_canglan',   slot: 'weapon', classId: 'warrior', weaponType: 'greatsword', star: 3, reqLv: 20, name: '沧澜断水剑', dmg: 23, style: '',         desc: '海蓝水波锻纹，银龙护手', vfx: '#0369a1', vfx2: '#38bdf8', art: { shape: 'wave',        c1: '#0284c7', c2: '#bae6fd', guard: '#cbd5e1', gem: '#38bdf8' } },
    { id: 'gs_3_pojun',     slot: 'weapon', classId: 'warrior', weaponType: 'greatsword', star: 3, reqLv: 20, name: '破军玄金剑', dmg: 25, style: '',         desc: '暗金重甲纹刃，棱刺阔剑', vfx: '#a16207', vfx2: '#fde047', art: { shape: 'lance',       c1: '#44403c', c2: '#facc15', guard: '#a16207', gem: '#fef08a' } },
    { id: 'gs_4_zhenyue',   slot: 'weapon', classId: 'warrior', weaponType: 'greatsword', star: 4, reqLv: 30, name: '镇岳圣剑',   dmg: 36, style: '重劈流',   desc: '鎏金白玉圣纹，宽厚方脊', vfx: '#d97706', vfx2: '#fef08a', art: { shape: 'holy',        c1: '#fef3c7', c2: '#f59e0b', guard: '#d97706', gem: '#38bdf8' } },
    { id: 'gs_4_xiuluo',    slot: 'weapon', classId: 'warrior', weaponType: 'greatsword', star: 4, reqLv: 30, name: '修罗血煞刃', dmg: 31, style: '暴击流',   critChance: 0.14, critMult: 0.20, desc: '暗红煞铁锯刃，赤玉魔瞳', vfx: '#991b1b', vfx2: '#f43f5e', art: { shape: 'crimson_saw', c1: '#27272a', c2: '#e11d48', guard: '#7f1d1d', gem: '#ff2e55' } },
    { id: 'gs_4_jilei',     slot: 'weapon', classId: 'warrior', weaponType: 'greatsword', star: 4, reqLv: 30, name: '疾雷奔云剑', dmg: 30, style: '攻速流',   atkSpd: 0.22, desc: '亮银雷纹窄重剑，紫晶格', vfx: '#7c3aed', vfx2: '#c4b5fd', art: { shape: 'lightning',   c1: '#e2e8f0', c2: '#a78bfa', guard: '#6d28d9', gem: '#e9d5ff' } },
    { id: 'gs_4_liekong',   slot: 'weapon', classId: 'warrior', weaponType: 'greatsword', star: 4, reqLv: 30, name: '裂空阔岳剑', dmg: 32, style: '阔斩流',   reachMult: 0.20, desc: '巨幅扇形阔刃，青铜龙纹', vfx: '#0f766e', vfx2: '#5eead4', art: { shape: 'cleaver',     c1: '#115e59', c2: '#5eead4', guard: '#b45309', gem: '#fde047' } },
    { id: 'gs_5_kaitian',   slot: 'weapon', classId: 'warrior', weaponType: 'greatsword', star: 5, reqLv: 40, name: '开天诛神',   dmg: 52, style: '霸王破阵', critChance: 0.12, reachMult: 0.18, desc: '炽金天陨神铁，双龙盘脊', vfx: '#ea580c', vfx2: '#fde047', art: { shape: 'dragon_sun',  c1: '#fde047', c2: '#ff4d5a', guard: '#b91c1c', gem: '#ffffff' } },
    { id: 'gs_5_molong',    slot: 'weapon', classId: 'warrior', weaponType: 'greatsword', star: 5, reqLv: 40, name: '墨龙吞日剑', dmg: 46, style: '狂潮疾斩', atkSpd: 0.28, critMult: 0.35, desc: '太初玄墨玉刃，金鳞剑脊', vfx: '#1c1917', vfx2: '#fbbf24', art: { shape: 'ink_dragon',  c1: '#09090b', c2: '#fbbf24', guard: '#d97706', gem: '#f97316' } },

    // --- Katanas (居合刺客专属 · 14 种: 2 / 3 / 3 / 4 / 2) ---
    { id: 'kt_1_yeying',    slot: 'weapon', classId: 'assassin', weaponType: 'katana', star: 1, reqLv: 1,  name: '夜樱太刀',   dmg: 9,  style: '',           desc: '乌木鞘配樱粉刃纹，素钢刀身', vfx: '#be185d', vfx2: '#fda4af', art: { shape: 'sakura',          c1: '#f8fafc', c2: '#ff7eb6', saya: '#18181b', trim: '#f5c451' } },
    { id: 'kt_1_qingzhu',   slot: 'weapon', classId: 'assassin', weaponType: 'katana', star: 1, reqLv: 1,  name: '青竹打刀',   dmg: 11, style: '',           desc: '翠竹漆鞘，薄弧青钢直刀', vfx: '#15803d', vfx2: '#86efac', art: { shape: 'bamboo_kt',       c1: '#ecfdf5', c2: '#22c55e', saya: '#14532d', trim: '#86efac' } },
    { id: 'kt_2_shuangye',  slot: 'weapon', classId: 'assassin', weaponType: 'katana', star: 2, reqLv: 10, name: '霜叶胁差',   dmg: 16, style: '',           desc: '银白冰纹鞘，寒霜曲刃', vfx: '#0284c7', vfx2: '#e0f2fe', art: { shape: 'frost_kt',        c1: '#e0f2fe', c2: '#38bdf8', saya: '#cbd5e1', trim: '#0284c7' } },
    { id: 'kt_2_liuying',   slot: 'weapon', classId: 'assassin', weaponType: 'katana', star: 2, reqLv: 10, name: '流萤幽刃',   dmg: 18, style: '',           desc: '翠磷黑铁刀身，荧光刀纹', vfx: '#059669', vfx2: '#6ee7b7', art: { shape: 'firefly',         c1: '#1e293b', c2: '#34d399', saya: '#064e3b', trim: '#6ee7b7' } },
    { id: 'kt_2_zidian',    slot: 'weapon', classId: 'assassin', weaponType: 'katana', star: 2, reqLv: 10, name: '紫电妖刀',   dmg: 20, style: '',           desc: '紫漆雷纹鞘，紫芒弯刀', vfx: '#7e22ce', vfx2: '#d8b4fe', art: { shape: 'purple_kt',       c1: '#f3e8ff', c2: '#a855f7', saya: '#3b0764', trim: '#fde047' } },
    { id: 'kt_3_feiying',   slot: 'weapon', classId: 'assassin', weaponType: 'katana', star: 3, reqLv: 20, name: '绯樱绝影',   dmg: 28, style: '',           desc: '朱红描金鞘，绯红花纹刀身', vfx: '#e11d48', vfx2: '#fda4af', art: { shape: 'crimson_sakura',  c1: '#fff1f2', c2: '#e11d48', saya: '#7f1d1d', trim: '#fbbf24' } },
    { id: 'kt_3_youlan',    slot: 'weapon', classId: 'assassin', weaponType: 'katana', star: 3, reqLv: 20, name: '幽兰残月刀', dmg: 31, style: '',           desc: '靛青银月格，深弧残月刃', vfx: '#1d4ed8', vfx2: '#93c5fd', art: { shape: 'crescent',        c1: '#dbeafe', c2: '#2563eb', saya: '#1e3a8a', trim: '#e2e8f0' } },
    { id: 'kt_3_leiming',   slot: 'weapon', classId: 'assassin', weaponType: 'katana', star: 3, reqLv: 20, name: '雷鸣一闪刃', dmg: 34, style: '',           desc: '黑金雷电锷，锋锐长直刃', vfx: '#ca8a04', vfx2: '#fef08a', art: { shape: 'thunder_kt',      c1: '#fef9c3', c2: '#eab308', saya: '#1c1917', trim: '#fde047' } },
    { id: 'kt_4_longyue',   slot: 'weapon', classId: 'assassin', weaponType: 'katana', star: 4, reqLv: 30, name: '胧月妖刀',   dmg: 48, style: '一闪重伤流', desc: '银紫雾面长刃，满月金锷', vfx: '#6d28d9', vfx2: '#e9d5ff', art: { shape: 'moon_kt',         c1: '#ede9fe', c2: '#7c3aed', saya: '#2e1065', trim: '#fde047' } },
    { id: 'kt_4_qianben',   slot: 'weapon', classId: 'assassin', weaponType: 'katana', star: 4, reqLv: 30, name: '千本落樱',   dmg: 42, style: '暴击流',     critChance: 0.16, critMult: 0.25, desc: '绯金雕花长鞘，樱晶透刃', vfx: '#be185d', vfx2: '#fde047', art: { shape: 'thousand_sakura', c1: '#fce7f3', c2: '#ec4899', saya: '#831843', trim: '#fde047' } },
    { id: 'kt_4_jifeng',    slot: 'weapon', classId: 'assassin', weaponType: 'katana', star: 4, reqLv: 30, name: '疾风断魂刃', dmg: 40, style: '普攻疾影流', atkSpd: 0.25, desc: '轻羽玄钢细刀，风纹流线', vfx: '#0d9488', vfx2: '#99f6e4', art: { shape: 'wind_kt',         c1: '#ccfbf1', c2: '#14b8a6', saya: '#134e4a', trim: '#5eead4' } },
    { id: 'kt_4_yingyue',   slot: 'weapon', classId: 'assassin', weaponType: 'katana', star: 4, reqLv: 30, name: '影月长太刀', dmg: 44, style: '延锋流',     reachMult: 0.22, desc: '加长野太刀身，玄铁暗纹', vfx: '#4c1d95', vfx2: '#a78bfa', art: { shape: 'nodachi',         c1: '#312e81', c2: '#c084fc', saya: '#0f172a', trim: '#a78bfa' } },
    { id: 'kt_5_yanmo',     slot: 'weapon', classId: 'assassin', weaponType: 'katana', star: 5, reqLv: 40, name: '天照·阎魔',  dmg: 68, style: '极意一闪',   critChance: 0.18, critMult: 0.35, desc: '漆黑阎魔鞘，炽金血纹妖刃', vfx: '#dc2626', vfx2: '#fde047', art: { shape: 'enma',            c1: '#18181b', c2: '#ef4444', saya: '#09090b', trim: '#fbbf24' } },
    { id: 'kt_5_jiuxiao',   slot: 'weapon', classId: 'assassin', weaponType: 'katana', star: 5, reqLv: 40, name: '九霄樱雷神刃', dmg: 60, style: '无间连斩', atkSpd: 0.30, reachMult: 0.20, desc: '绯玉金雷神鞘，流光星辰刃', vfx: '#9333ea', vfx2: '#ff7eb6', art: { shape: 'celestial',       c1: '#fdf4ff', c2: '#d946ef', saya: '#581c87', trim: '#fde047' } },

    // --- Universal Armors (全职业通用 · 14 种 · 生命增幅已降50%且移除移速) ---
    { id: 'ar_1_buxan',     slot: 'armor', classId: 'all', star: 1, reqLv: 1,  name: '游侠布衫',     hp: 6,   def: 3,  style: '',         desc: '素灰粗麻交领劲装，布带束腰', art: { shape: 'robe',           c1: '#78716c', c2: '#d6d3d1', trim: '#a8a29e' } },
    { id: 'ar_1_pijia',     slot: 'armor', classId: 'all', star: 1, reqLv: 1,  name: '熟牛皮甲',     hp: 9,   def: 5,  style: '',         desc: '褐黄厚牛皮护胸，铆钉皮肩', art: { shape: 'leather',        c1: '#92400e', c2: '#d97706', trim: '#fcd34d' } },
    { id: 'ar_2_qinglan',   slot: 'armor', classId: 'all', star: 2, reqLv: 10, name: '青岚轻铠',     hp: 16,  def: 9,  style: '',         desc: '竹青细鳞轻甲，墨布披肩', art: { shape: 'scale_jade',     c1: '#047857', c2: '#34d399', trim: '#a7f3d0' } },
    { id: 'ar_2_xuantie',   slot: 'armor', classId: 'all', star: 2, reqLv: 10, name: '玄铁鳞甲',     hp: 21,  def: 12, style: '',         desc: '乌铁重叠鱼鳞甲，铜护心镜', art: { shape: 'scale_iron',     c1: '#3f3f46', c2: '#71717a', trim: '#d97706' } },
    { id: 'ar_3_cangyun',   slot: 'armor', classId: 'all', star: 3, reqLv: 20, name: '苍云宝甲',     hp: 31,  def: 16, style: '',         desc: '银蓝云纹精钢甲，丝绸战带', art: { shape: 'cloud_steel',    c1: '#0369a1', c2: '#7dd3fc', trim: '#e0f2fe' } },
    { id: 'ar_3_jinsi',     slot: 'armor', classId: 'all', star: 3, reqLv: 20, name: '金丝软猬甲',   hp: 36,  def: 19, style: '',         desc: '织金软甲内衬，暗金刺纹', art: { shape: 'gold_silk',      c1: '#a16207', c2: '#fde047', trim: '#fef08a' } },
    { id: 'ar_3_xuanwu',    slot: 'armor', classId: 'all', star: 3, reqLv: 20, name: '玄武镇岳甲',   hp: 42,  def: 22, style: '',         desc: '厚重青黑龟纹铁铠，金边肩甲', art: { shape: 'tortoise',       c1: '#1e3a3a', c2: '#0f766e', trim: '#fbbf24' } },
    { id: 'ar_4_hanshuang', slot: 'armor', classId: 'all', star: 4, reqLv: 30, name: '寒霜玄冰铠',   hp: 53,  def: 36, style: '铁壁流',   desc: '冰晶蓝银重铠，霜纹护领', art: { shape: 'ice_plate',      c1: '#0284c7', c2: '#bae6fd', trim: '#ffffff' } },
    { id: 'ar_4_chixiao',   slot: 'armor', classId: 'all', star: 4, reqLv: 30, name: '赤霄血龙甲',   hp: 83,  def: 24, style: '气血流',   desc: '朱红鎏金厚重龙铠，战气盎然', art: { shape: 'blood_dragon',   c1: '#991b1b', c2: '#ef4444', trim: '#fbbf24' } },
    { id: 'ar_4_baihu',     slot: 'armor', classId: 'all', star: 4, reqLv: 30, name: '白虎御风甲',   hp: 48,  def: 24, style: '疾攻流',   atkSpd: 0.10, desc: '素白银虎轻甲，飘逸羽肩', art: { shape: 'white_tiger',    c1: '#e2e8f0', c2: '#94a3b8', trim: '#38bdf8' } },
    { id: 'ar_4_xiuluo',    slot: 'armor', classId: 'all', star: 4, reqLv: 30, name: '修罗狂战铠',   hp: 58,  def: 25, style: '狂攻流',   critChance: 0.10, dmgMult: 0.12, desc: '黑红煞纹战铠，暗金棘肩', art: { shape: 'asura_plate',    c1: '#18181b', c2: '#dc2626', trim: '#f59e0b' } },
    { id: 'ar_5_qilin',     slot: 'armor', classId: 'all', star: 5, reqLv: 40, name: '镇魔麒麟神铠', hp: 105, def: 52, style: '不动如山', desc: '鎏金瑞兽重铠，麒麟护心宝镜', art: { shape: 'qilin',          c1: '#b45309', c2: '#fde047', trim: '#fffbeb' } },
    { id: 'ar_5_tianyi',    slot: 'armor', classId: 'all', star: 5, reqLv: 40, name: '苍穹金缕天衣', hp: 85,  def: 38, style: '踏云绝影', atkSpd: 0.16, desc: '玉白金丝仙袍，云霞霓裳流光', art: { shape: 'celestial_robe', c1: '#f8fafc', c2: '#c084fc', trim: '#fde047' } },
    { id: 'ar_5_shanhe',    slot: 'armor', classId: 'all', star: 5, reqLv: 40, name: '山河玄墨圣甲', hp: 98,  def: 42, style: '墨锋破阵', critChance: 0.14, dmgMult: 0.18, desc: '墨玉鎏金帝甲，山河浮雕披风', art: { shape: 'imperial_ink',   c1: '#0c0a09', c2: '#d97706', trim: '#fef08a' } }
  ];

  const spears=[
    ['白蜡枪',1,7,'#e8dcc2'],['红缨枪',1,9,'#f2e4cb'],
    ['虎牙枪',2,13,'#ffb060'],['青竹枪',2,16,'#8cebae'],['寒铁枪',2,18,'#9cbfee'],
    ['流云',3,24,'#8beaff'],['破阵',3,27,'#ffa571'],['惊雷',3,30,'#dcb5ff'],
    ['龙胆',4,41,'#60cbff',{critChance:.14}],['追月',4,36,'#ffeb91',{atkSpd:.22}],
    ['断魂',4,39,'#fa729c',{critMult:.55}],['覆海',4,37,'#42e3c1',{reachMult:.18}],
    ['百鸟朝凤枪',5,60,'#ff682f',{critChance:.17,critMult:.42}],['九霄盘龙枪',5,54,'#53e2f3',{atkSpd:.25,reachMult:.15}]
  ].map(([name,star,dmg,vfx,extra],pole)=>({
    id:'sp_'+pole,slot:'weapon',classId:'lancer',weaponType:'spear',pole,star,reqLv:STAR_META[star].reqLv,
    name,dmg,vfx,vfx2:'#fff3ce',desc:'银枪 · 六合枪法',...extra
  }));
  ALL_ITEMS_LIST.push(...spears);
  const ITEMS_DB = {};
  const ITEMS_BY_STAR = { 1: [], 2: [], 3: [], 4: [], 5: [] };
  ALL_ITEMS_LIST.forEach(it => { ITEMS_DB[it.id] = it; ITEMS_BY_STAR[it.star].push(it); });

  function getItemDef(id) { return ITEMS_DB[id] || null; }
  function getEquippedWeapon(p = player) {
    if (!p) return ITEMS_DB.gs_1_xuantie;
    return ITEMS_DB[p.equippedWeaponId] || ITEMS_DB[DEFAULT_WEAPON_ID[p.classId]] || ITEMS_DB.gs_1_xuantie;
  }
  function getEquippedArmor(p = player) {
    if (!p || !p.equippedArmorId) return null;
    return ITEMS_DB[p.equippedArmorId] || null;
  }
  function getMaxUnlockedStar(lv = 1) {
    if (lv >= 40) return 5;
    if (lv >= 30) return 4;
    if (lv >= 20) return 3;
    if (lv >= 10) return 2;
    return 1;
  }
  function getXpNeeded(lv) {
    return Math.round(65 + (lv - 1) * 42 + Math.pow(lv - 1, 2.08) * 9.5);
  }
  function getMaxEnhanceLv(star) { return Math.max(5, Math.min(25, (star || 1) * 5)); }
  function getEnhanceCost(star, curEnh = 0) { return Math.round(15 * (star || 1) + curEnh * 8 * (star || 1)); }
  function getEnhancedItemStats(def, enhLv = 0) {
    if (!def) return { dmg: 0, hp: 0, def: 0 };
    const e = Math.max(0, Math.min(getMaxEnhanceLv(def.star), enhLv || 0));
    if (def.slot === 'weapon') {
      const dmg = e > 0 ? Math.max(def.dmg + e, Math.round(def.dmg * (1 + e * 0.05))) : def.dmg;
      return { dmg, hp: 0, def: 0 };
    }
    const hp = e > 0 ? Math.max(def.hp + e, Math.round(def.hp * (1 + e * 0.05))) : def.hp;
    const armDef = e > 0 ? Math.max(def.def + e, Math.round(def.def * (1 + e * 0.05))) : def.def;
    return { dmg: 0, hp, def: armDef };
  }

  // --- 5-Star Random 3-Distinct-Affix System (Scales with Enhance +0 -> +25; Thorns max 60%) ---
  const WEAPON_AFFIX_POOL = {
    atkSpd:     { key: 'atkSpd',     name: '攻击速度', min: 4,  max: 8,  mult25: 2.50, unit: '%', scale: 0.01 },
    dmgPct:     { key: 'dmgPct',     name: '攻击伤害', min: 5,  max: 10, mult25: 3.00, unit: '%', scale: 0.01 },
    critChance: { key: 'critChance', name: '暴击率',   min: 3,  max: 6,  mult25: 2.67, unit: '%', scale: 0.01 },
    critMult:   { key: 'critMult',   name: '暴击伤害', min: 10, max: 20, mult25: 2.50, unit: '%', scale: 0.01 },
    reachMult:  { key: 'reachMult',  name: '攻击范围', min: 5,  max: 10, mult25: 2.50, unit: '%', scale: 0.01 },
    knockback:  { key: 'knockback',  name: '击退效果', min: 15, max: 30, mult25: 2.50, unit: '%', scale: 0.01 }
  };
  const ARMOR_AFFIX_POOL = {
    defPct:     { key: 'defPct',     name: '防御力',   min: 4,  max: 8,  mult25: 3.00, unit: '%', scale: 0.01 },
    hpPct:      { key: 'hpPct',      name: '生命值',   min: 5,  max: 10, mult25: 3.00, unit: '%', scale: 0.01 },
    moveSpeed:  { key: 'moveSpeed',  name: '移动速度', min: 6,  max: 12, mult25: 2.50, unit: '',  scale: 1 },
    thorns:     { key: 'thorns',     name: '反伤比例', min: 12, max: 24, mult25: 2.50, unit: '%', scale: 0.01, cap: 60 }
  };
  function getAffixPoolForSlot(slot) { return slot === 'armor' ? ARMOR_AFFIX_POOL : WEAPON_AFFIX_POOL; }
  function rollItemAffixes(def, quality = 'rand', customKeys = null) {
    if (!def || def.star < 5) return [];
    const pool = getAffixPoolForSlot(def.slot);
    const allKeys = Object.keys(pool);
    let chosenKeys = [];
    if (Array.isArray(customKeys) && customKeys.length > 0) {
      for (const k of customKeys) if (pool[k] && !chosenKeys.includes(k)) chosenKeys.push(k);
    }
    const rem = allKeys.filter(k => !chosenKeys.includes(k)).sort(() => Math.random() - 0.5);
    while (chosenKeys.length < 3 && rem.length > 0) chosenKeys.push(rem.shift());
    return chosenKeys.slice(0, 3).map(k => {
      const m = pool[k];
      let baseVal = m.min;
      if (quality === 'max') baseVal = m.max;
      else if (quality === 'min') baseVal = m.min;
      else baseVal = +(m.min + Math.random() * (m.max - m.min)).toFixed(1);
      return { key: k, baseVal };
    });
  }
  function getAffixScaledVal(slot, af, enhLv = 0) {
    const pool = getAffixPoolForSlot(slot);
    const m = pool[af && af.key];
    if (!m) return 0;
    const e = Math.max(0, Math.min(25, enhLv || 0));
    let v = (af.baseVal || m.min) * (1 + (e / 25) * (m.mult25 - 1));
    if (m.cap !== undefined) v = Math.min(m.cap, v);
    return +v.toFixed(1);
  }
  function formatAffixSingle(slot, af, enhLv = 0) {
    const pool = getAffixPoolForSlot(slot);
    const m = pool[af && af.key];
    if (!m) return '';
    const v = getAffixScaledVal(slot, af, enhLv);
    const numStr = Number.isInteger(v) ? String(v) : v.toFixed(1).replace(/\.0$/, '');
    return `${m.name} +${numStr}${m.unit}`;
  }
  function renderAffixPillsHTML(def, affixes, enhLv = 0) {
    if (!def || def.star < 5 || !Array.isArray(affixes) || affixes.length === 0) return '';
    return `<div class="affix-pill-list">${affixes.map(af => `<span class="affix-pill">${formatAffixSingle(def.slot, af, enhLv)}</span>`).join('')}</div>`;
  }

  function formatItemStatsText(def, enhLv = 0) {
    if (!def) return '';
    const st = getEnhancedItemStats(def, enhLv);
    const parts = [];
    if (def.slot === 'weapon') parts.push(`攻击伤害 ${st.dmg}`);
    else { parts.push(`生命值 +${st.hp}`); parts.push(`防御力 +${st.def}`); }
    if (def.critChance) parts.push(`暴击率 +${Math.round(def.critChance * 100)}%`);
    if (def.critMult) parts.push(`暴击伤害 +${Math.round(def.critMult * 100)}%`);
    if (def.atkSpd) parts.push(`攻击速度 +${Math.round(def.atkSpd * 100)}%`);
    if (def.reachMult) parts.push(`攻击范围 +${Math.round(def.reachMult * 100)}%`);
    if (def.dmgMult) parts.push(`攻击伤害 +${Math.round(def.dmgMult * 100)}%`);
    return parts.join(' · ');
  }
  function isMountainUnlocked(mIdx) {
    if (mIdx <= 0) return true;
    const slot = activeSlotIdx >= 0 ? saveSlots[activeSlotIdx] : null;
    const cleared = slot && Array.isArray(slot.clearedMountains) ? slot.clearedMountains : [];
    return cleared.includes(mIdx - 1);
  }
  // Difficulty curve capped around 4-star gear so 5-star is luxurious icing on the cake (锦上添花)
  function getEnemyTierScales(effLv) {
    const anchors = [
      { lv: 1,  hp: 1.0,  dmg: 1.0 },
      { lv: 10, hp: 2.5,  dmg: 1.85 },
      { lv: 20, hp: 4.8,  dmg: 3.1 },
      { lv: 30, hp: 8.2,  dmg: 4.8 },
      { lv: 50, hp: 11.2, dmg: 6.2 }
    ];
    const lv = Math.max(1, Math.min(50, effLv || 1));
    for (let i = 0; i < anchors.length - 1; i++) {
      const a = anchors[i], b = anchors[i + 1];
      if (lv <= b.lv) {
        const t = (lv - a.lv) / (b.lv - a.lv);
        return { hp: a.hp + (b.hp - a.hp) * t, dmg: a.dmg + (b.dmg - a.dmg) * t };
      }
    }
    return { hp: 11.2, dmg: 6.2 };
  }

  // --- Custom Procedural Weapon & Armor Icons (42 Unique Icons) & In-Hand Sprites (28 Unique Weapons) ---
  const itemIconCanvasCache = {};
  const itemIconUrlCache = {};

  function drawGreatswordVector(g, def, scale = 1) {
    const a = def.art, sm = STAR_META[def.star];
    g.save();
    g.scale(scale, scale);
    g.shadowColor = sm.glow; g.shadowBlur = 4 + def.star * 2.5;
    // Pommel & Hilt
    g.fillStyle = a.shape === 'bamboo' ? '#064e3b' : '#451a03';
    g.fillRect(-30, -3.6, 20, 7.2);
    if (a.shape === 'bamboo') {
      g.strokeStyle = '#6ee7b7'; g.lineWidth = 1.4;
      [-26, -20, -14].forEach(bx => { g.beginPath(); g.moveTo(bx, -4); g.lineTo(bx, 4); g.stroke(); });
    }
    g.fillStyle = a.guard;
    g.beginPath(); g.arc(-32, 0, 5.2, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#161310'; g.lineWidth = 1.2; g.stroke();

    // Distinct Crossguard by shape
    g.fillStyle = a.guard;
    if (a.shape === 'flame' || a.shape === 'dragon_sun') {
      g.beginPath(); g.moveTo(-12, -18); g.quadraticCurveTo(-4, -10, -5, 0); g.quadraticCurveTo(-4, 10, -12, 18);
      g.lineTo(-4, 15); g.lineTo(2, 0); g.lineTo(-4, -15); g.closePath(); g.fill();
    } else if (a.shape === 'frost' || a.shape === 'lightning') {
      g.beginPath(); g.moveTo(-10, -16); g.lineTo(-4, -6); g.lineTo(1, 0); g.lineTo(-4, 6); g.lineTo(-10, 16);
      g.lineTo(-13, 8); g.lineTo(-13, -8); g.closePath(); g.fill();
    } else if (a.shape === 'holy' || a.shape === 'ink_dragon') {
      g.fillRect(-12, -16, 8, 32);
      g.fillStyle = a.c2; g.fillRect(-10, -13, 4, 26);
    } else {
      g.fillRect(-11, -14, 7.5, 28);
    }
    g.strokeStyle = '#161310'; g.lineWidth = 1.3; g.stroke();

    // Distinct Blade Silhouette by shape
    const bGrad = g.createLinearGradient(-4, -12, 56, 12);
    bGrad.addColorStop(0, a.c1); bGrad.addColorStop(0.55, a.c2); bGrad.addColorStop(1, a.c1);
    g.fillStyle = bGrad;
    g.beginPath();
    if (a.shape === 'cleaver') {
      g.moveTo(-3, -7); g.lineTo(36, -13); g.lineTo(54, -9); g.lineTo(59, 0); g.lineTo(54, 10); g.lineTo(34, 13); g.lineTo(-3, 7);
    } else if (a.shape === 'serrated' || a.shape === 'crimson_saw') {
      g.moveTo(-3, -8);
      for (let x = 6; x <= 42; x += 9) { g.lineTo(x, -11); g.lineTo(x + 4, -7); }
      g.lineTo(56, 0); g.lineTo(44, 7.5); g.lineTo(-3, 8.5);
    } else if (a.shape === 'flame') {
      g.moveTo(-3, -9); g.bezierCurveTo(14, -14, 24, -4, 38, -11); g.lineTo(57, 0);
      g.lineTo(38, 11); g.bezierCurveTo(24, 4, 14, 14, -3, 9);
    } else if (a.shape === 'wave') {
      g.moveTo(-3, -7.5); g.quadraticCurveTo(22, -13, 48, -6); g.lineTo(57, -1);
      g.lineTo(46, 7); g.quadraticCurveTo(20, 4, -3, 8);
    } else if (a.shape === 'lance') {
      g.moveTo(-3, -10); g.lineTo(18, -12); g.lineTo(22, -7); g.lineTo(44, -6); g.lineTo(60, 0);
      g.lineTo(44, 6); g.lineTo(22, 7); g.lineTo(18, 12); g.lineTo(-3, 10);
    } else if (a.shape === 'lightning') {
      g.moveTo(-3, -6); g.lineTo(18, -8); g.lineTo(25, -4); g.lineTo(44, -7); g.lineTo(58, 0);
      g.lineTo(44, 6); g.lineTo(25, 4); g.lineTo(18, 7.5); g.lineTo(-3, 6);
    } else if (a.shape === 'holy') {
      g.moveTo(-3, -10); g.lineTo(48, -9); g.lineTo(57, 0); g.lineTo(48, 9); g.lineTo(-3, 10);
    } else if (a.shape === 'dragon_sun' || a.shape === 'ink_dragon') {
      g.moveTo(-3, -10.5); g.lineTo(16, -12); g.lineTo(45, -8.5); g.lineTo(62, 0); g.lineTo(45, 8.5); g.lineTo(16, 12); g.lineTo(-3, 10.5);
    } else if (a.shape === 'frost') {
      g.moveTo(-3, -8.5); g.lineTo(20, -10); g.lineTo(26, -6); g.lineTo(45, -8); g.lineTo(57, 0);
      g.lineTo(45, 8); g.lineTo(26, 6); g.lineTo(20, 10); g.lineTo(-3, 8.5);
    } else if (a.shape === 'straight') {
      g.moveTo(-3, -7); g.lineTo(46, -6); g.lineTo(55, 0); g.lineTo(46, 6); g.lineTo(-3, 7);
    } else {
      g.moveTo(-3, -8.5); g.lineTo(43, -6.5); g.lineTo(55, 0); g.lineTo(43, 6.5); g.lineTo(-3, 8.5);
    }
    g.closePath(); g.fill();
    g.strokeStyle = '#161310'; g.lineWidth = 1.6; g.stroke();

    // Central fuller / spine ornament
    g.strokeStyle = a.gem; g.lineWidth = def.star >= 4 ? 2.0 : 1.3;
    g.beginPath(); g.moveTo(2, 0); g.lineTo(44, 0); g.stroke();
    if (def.star >= 5) {
      g.strokeStyle = a.c2; g.lineWidth = 1.6;
      g.beginPath();
      for (let x = 4; x <= 44; x += 8) { g.moveTo(x, -4); g.lineTo(x + 4, 4); }
      g.stroke();
    }
    // Guard gem
    g.fillStyle = a.gem;
    g.beginPath(); g.arc(-7.5, 0, def.star >= 4 ? 4.3 : 3.4, 0, Math.PI * 2); g.fill();
    g.restore();
  }

  function drawKatanaVector(g, def, sheathed = false, scale = 1) {
    const a = def.art, sm = STAR_META[def.star];
    g.save();
    g.scale(scale, scale);
    g.shadowColor = sm.glow; g.shadowBlur = 4 + def.star * 2.5;
    const extraLen = (a.shape === 'nodachi' || def.star >= 5) ? 9 : (a.shape === 'frost_kt' ? -6 : 0);

    if (sheathed) {
      g.fillStyle = a.saya || '#18181b';
      g.beginPath();
      g.moveTo(-16, -4); g.quadraticCurveTo(16, -6, 40 + extraLen * 0.6, -2);
      g.lineTo(39 + extraLen * 0.6, 4); g.quadraticCurveTo(15, 1, -16, 3.8); g.closePath();
      g.fill();
      g.strokeStyle = a.trim; g.lineWidth = 1.5; g.stroke();
      g.fillStyle = a.trim; g.fillRect(-10, -9.5, 4.2, 19);
      g.fillStyle = '#27272a'; g.fillRect(-29, -3.2, 19, 6.4);
      g.strokeStyle = a.c2; g.lineWidth = 1.1;
      for (let x = -26; x <= -14; x += 4) { g.beginPath(); g.moveTo(x, -3); g.lineTo(x + 2, 3); g.stroke(); }
    } else {
      // Tsuka (wrapped hilt)
      g.fillStyle = '#1f1d20'; g.fillRect(-28, -3, 19, 6);
      g.strokeStyle = a.trim; g.lineWidth = 1.1;
      for (let x = -26; x <= -12; x += 4.5) { g.beginPath(); g.moveTo(x, -2.8); g.lineTo(x + 2.5, 2.8); g.stroke(); }
      // Tsuba (distinct guard)
      g.fillStyle = a.trim;
      if (a.shape === 'moon_kt' || a.shape === 'crescent') {
        g.beginPath(); g.arc(-8, 0, 7.5, 0, Math.PI * 2); g.fill();
      } else if (a.shape === 'thunder_kt' || a.shape === 'enma') {
        g.beginPath(); g.moveTo(-9, -11); g.lineTo(-5, -4); g.lineTo(-7, 0); g.lineTo(-5, 4); g.lineTo(-9, 11); g.lineTo(-11, 0); g.closePath(); g.fill();
      } else {
        g.fillRect(-10, -9.5, 4.2, 19);
      }
      g.strokeStyle = '#161310'; g.lineWidth = 1.1; g.stroke();

      // Blade curvature by shape
      const curveLift = (a.shape === 'crescent' || a.shape === 'purple_kt') ? -11 : (a.shape === 'bamboo_kt' || a.shape === 'thunder_kt' ? -3 : -7);
      const bGrad = g.createLinearGradient(-5, -8, 56 + extraLen, 6);
      bGrad.addColorStop(0, a.c1); bGrad.addColorStop(0.65, '#ffffff'); bGrad.addColorStop(1, a.c2);
      g.fillStyle = bGrad;
      g.beginPath();
      g.moveTo(-6, -3.2);
      g.quadraticCurveTo(22, curveLift, 55 + extraLen, -2);
      g.lineTo(49 + extraLen, 3.4);
      g.quadraticCurveTo(20, curveLift * 0.35 + 1.5, -6, 2.8);
      g.closePath(); g.fill();
      g.strokeStyle = a.c2; g.lineWidth = 1.9; g.stroke();

      // Special blade pattern (hamon / firefly dots / sakura / thunder)
      if (a.shape === 'firefly' || a.shape === 'celestial') {
        g.fillStyle = a.c2;
        [8, 18, 28, 38].forEach((px, idx) => { g.beginPath(); g.arc(px, curveLift * 0.32 + (idx % 2 ? 1.5 : -1), 1.8, 0, Math.PI * 2); g.fill(); });
      } else if (def.star >= 4) {
        g.strokeStyle = a.trim; g.lineWidth = 1.2;
        g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(22, curveLift * 0.55, 46 + extraLen * 0.8, 0); g.stroke();
      }
    }
    g.restore();
  }

  function drawArmorIconVector(g, def) {
    const a = def.art, sm = STAR_META[def.star];
    g.save();
    g.translate(32, 33);
    g.shadowColor = sm.glow; g.shadowBlur = 4 + def.star * 2.2;

    // Optional Cape / Ribbon behind armor for special pieces
    if (a.shape === 'scale_jade' || a.shape === 'imperial_ink' || a.shape === 'celestial_robe') {
      g.fillStyle = a.shape === 'celestial_robe' ? 'rgba(192,132,252,0.45)' : 'rgba(22,19,16,0.72)';
      g.beginPath(); g.moveTo(-18, -14); g.lineTo(18, -14); g.lineTo(23, 21); g.lineTo(-23, 21); g.closePath(); g.fill();
    }

    // Main Torso Cuirass / Robe
    const grad = g.createLinearGradient(-16, -18, 16, 20);
    grad.addColorStop(0, a.c1); grad.addColorStop(0.55, a.c2); grad.addColorStop(1, a.c1);
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(-10, -18); g.lineTo(-4, -13); g.lineTo(4, -13); g.lineTo(10, -18);
    g.lineTo(20, -10); g.lineTo(16, 2); g.lineTo(13, 18); g.lineTo(0, 22); g.lineTo(-13, 18); g.lineTo(-16, 2); g.lineTo(-20, -10);
    g.closePath(); g.fill();
    g.strokeStyle = a.trim; g.lineWidth = 1.8; g.stroke();

    // Pauldrons (Shoulder guards) differentiated by armor tier/style
    g.fillStyle = a.c2;
    if (a.shape === 'asura_plate' || a.shape === 'ice_plate' || a.shape === 'blood_dragon') {
      // Spiked heavy pauldrons
      [-1, 1].forEach(s => {
        g.beginPath(); g.moveTo(s * 10, -17); g.lineTo(s * 24, -18); g.lineTo(s * 22, -4); g.lineTo(s * 14, -3); g.closePath();
        g.fill(); g.strokeStyle = a.trim; g.lineWidth = 1.4; g.stroke();
      });
    } else if (a.shape === 'white_tiger' || a.shape === 'celestial_robe') {
      // Feathered / cloud winged pauldrons
      [-1, 1].forEach(s => {
        g.beginPath(); g.moveTo(s * 9, -16); g.quadraticCurveTo(s * 24, -22, s * 22, -6); g.quadraticCurveTo(s * 16, -3, s * 12, -7); g.closePath();
        g.fill(); g.strokeStyle = a.trim; g.lineWidth = 1.4; g.stroke();
      });
    } else if (def.star >= 2) {
      [-1, 1].forEach(s => {
        g.beginPath(); g.ellipse(s * 16, -10, 6.5, 5, s * 0.35, 0, Math.PI * 2);
        g.fill(); g.strokeStyle = a.trim; g.lineWidth = 1.3; g.stroke();
      });
    }

    // Center Chest Ornament by shape
    if (a.shape === 'robe' || a.shape === 'celestial_robe') {
      g.strokeStyle = a.trim; g.lineWidth = 2;
      g.beginPath(); g.moveTo(-7, -15); g.lineTo(6, 5); g.moveTo(7, -15); g.lineTo(-3, -1); g.stroke();
      g.fillStyle = a.trim; g.fillRect(-13, 5, 26, 4);
    } else if (a.shape === 'scale_iron' || a.shape === 'qilin') {
      // Heart-mirror (护心宝镜)
      g.fillStyle = a.trim;
      g.beginPath(); g.arc(0, -1, a.shape === 'qilin' ? 7 : 5.5, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#161310'; g.lineWidth = 1.2; g.stroke();
      if (a.shape === 'qilin') { g.fillStyle = '#fffbeb'; g.beginPath(); g.arc(0, -1, 3, 0, Math.PI * 2); g.fill(); }
    } else if (a.shape === 'tortoise') {
      g.strokeStyle = a.trim; g.lineWidth = 1.5;
      g.beginPath();
      for (let i = 0; i < 6; i++) { const ang = i * Math.PI / 3; const rx = Math.cos(ang) * 7, ry = -1 + Math.sin(ang) * 7; if (i === 0) g.moveTo(rx, ry); else g.lineTo(rx, ry); }
      g.closePath(); g.stroke();
    } else if (a.shape === 'leather') {
      g.fillStyle = a.trim;
      [[-7, -7], [7, -7], [-7, 5], [7, 5], [0, -1]].forEach(([rx, ry]) => { g.beginPath(); g.arc(rx, ry, 1.8, 0, Math.PI * 2); g.fill(); });
    } else {
      // Layered lamellar plates / dragon ribs
      g.strokeStyle = a.trim; g.lineWidth = 1.4;
      [-4, 2, 8].forEach(ly => { g.beginPath(); g.moveTo(-10, ly); g.quadraticCurveTo(0, ly + 3.5, 10, ly); g.stroke(); });
      if (def.star >= 4) {
        g.fillStyle = a.trim; g.beginPath(); g.moveTo(0, -10); g.lineTo(4.5, -3); g.lineTo(0, 4); g.lineTo(-4.5, -3); g.closePath(); g.fill();
      }
    }
    g.restore();
  }

  // =========================================================================
  // --- Shared equipment, in-hand blades and room textures
  // =========================================================================
  const GS_1_4_IDS = ['gs_1_xuantie','gs_1_qinggang','gs_2_hanshuang','gs_2_huben','gs_2_mozhu','gs_3_chiyan','gs_3_canglan','gs_3_pojun','gs_4_zhenyue','gs_4_xiuluo','gs_4_jilei','gs_4_liekong'];
  const KT_1_4_IDS = ['kt_1_yeying','kt_1_qingzhu','kt_2_shuangye','kt_2_liuying','kt_2_zidian','kt_3_feiying','kt_3_youlan','kt_3_leiming','kt_4_longyue','kt_4_qianben','kt_4_jifeng','kt_4_yingyue'];
  const GS_ALL_IDS = [...GS_1_4_IDS, 'gs_5_kaitian', 'gs_5_molong'];
  const KT_ALL_IDS = [...KT_1_4_IDS, 'kt_5_yanmo', 'kt_5_jiuxiao'];
  const GS5_IDS    = ['gs_5_kaitian', 'gs_5_molong'];
  const KT5_IDS    = ['kt_5_yanmo', 'kt_5_jiuxiao'];
  const AR_1_5_IDS = ['ar_1_buxan','ar_1_pijia','ar_2_qinglan','ar_2_xuantie','ar_3_cangyun','ar_3_jinsi','ar_3_xuanwu','ar_4_hanshuang','ar_4_chixiao','ar_4_baihu','ar_4_xiuluo','ar_5_qilin','ar_5_tianyi','ar_5_shanhe'];
  const W5_IDS     = ['gs_5_kaitian','gs_5_molong','kt_5_yanmo','kt_5_jiuxiao'];

  const ASSET_IMGS = {};
  const ASSET_VER_Q = (typeof location !== 'undefined' && (location.protocol === 'http:' || location.protocol === 'https:')) ? `?v=${GAME_VERSION}` : '';
  function isAssetReady(img) {
    return !!(img && (img._ok || (img.complete && img.naturalWidth > 0)));
  }
  function loadAssetImage(key, relPath, onReady = null) {
    if (ASSET_IMGS[key]) return ASSET_IMGS[key];
    const img = ASSET_IMGS[key] = new Image();
    let attempt = 0, timer = 0;
    function request() {
      clearTimeout(timer);
      img._loading = true;
      img.src = relPath + ASSET_VER_Q + (attempt && ASSET_VER_Q ? '&retry=' + Date.now() : '');
    }
    img.onload = () => {
      img._ok = true; img._loading = false;
      clearTimeout(timer); window.removeEventListener('online', request);
      if (onReady) onReady();
    };
    img.onerror = () => {
      img._loading = false;
      timer = setTimeout(request, Math.min(60000, 800 * 2 ** Math.min(attempt++, 7)));
    };
    window.addEventListener('online', request);
    request(); return img;
  }

  function invalidateItemCachesAndRefreshUI() {
    for (const k in itemIconCanvasCache) delete itemIconCanvasCache[k];
    for (const k in itemIconUrlCache) delete itemIconUrlCache[k];
    if (state === 'equip') renderEquipmentModal();
    if (state === 'forge') renderForgeModal();
    if (state === 'map') refreshMapTopBar();
  }

  function initExternalAssets() {
    for(const name of ['terrace','banks','summit'])loadAssetImage(name,'assets/ink/'+name+'.webp');
    for(const m of [1,2,3,4])for(const k of ['terrace','bridge','banks','grove'])loadAssetImage(`${k}_${m}`,`assets/ink/${k}_${m}.webp`);
loadAssetImage('bossGate','assets/ink/boss_gate.webp');
loadAssetImage('tingfeng','assets/ink/garden.webp');
loadAssetImage('canopy','assets/ink/canopy.webp');
loadAssetImage('footwork','assets/ink/footwork.webp');
    for(const name of ['points','stride','spearwork','poles','legends'])loadAssetImage(name,'assets/ink/'+name+'.webp',name==='points'?invalidateItemCachesAndRefreshUI:null);
    loadAssetImage('bridge','assets/ink/bridge.webp');
    loadAssetImage('blades','assets/ink/blades.webp');
    loadAssetImage('equipment', 'assets/ink/equipment.webp', invalidateItemCachesAndRefreshUI);
    for (const key of ['actors','floors','props','mountains','unit1','unit2','unit3','unit4','gallery','lords','grove','elixir','prowl','courtyard'])
      loadAssetImage(key, key==='lords'?'assets/ink/heroes.webp':'assets/ink/'+key+'.webp');
  }

  // Equipment atlas: 14 greatswords, 14 blades, 14 armors, 14 sheaths.
  function itemCell(id, mode) {
    let i=GS_ALL_IDS.indexOf(id);
    if (i >= 0) return i;
    i=KT_ALL_IDS.indexOf(id);
    if (i >= 0) return i + (mode === 'sheath' ? 42 : 14);
    i=AR_1_5_IDS.indexOf(id);
    return i < 0 ? -1 : 28+i;
  }
  function getItemAtlasSlice(itemId, mode = 'icon') {
    const j=getItemDef(itemId)?.pole;if(j!=null&&isAssetReady(ASSET_IMGS.points))return {img:ASSET_IMGS.points,sx:j%7*128,sy:(j/7|0)*128,sw:128,sh:128};
    const img=ASSET_IMGS.equipment, i=itemCell(itemId,mode);
    if (i<0 || !isAssetReady(img)) return null;
    return {img, sx:i%7*128, sy:Math.floor(i/7)*128, sw:128, sh:128};
  }

  initExternalAssets();

  function getItemIconCanvas(itemId) {
    const def = getItemDef(itemId);
    if (!def) return null;
    if (itemIconCanvasCache[def.id]) return itemIconCanvasCache[def.id];
    const sm = STAR_META[def.star];
    const c = document.createElement('canvas');
    c.width = 96; c.height = 96;
    const g = c.getContext('2d');

    // Star-tinted Jianghu emblem backdrop
    const bg = g.createRadialGradient(48, 48, 6, 48, 48, 52);
    bg.addColorStop(0, sm.bg);
    bg.addColorStop(1, 'rgba(14, 12, 10, 0.92)');
    g.fillStyle = bg;
    g.fillRect(0, 0, 96, 96);
    g.strokeStyle = sm.border; g.lineWidth = 2.6;
    g.strokeRect(2.5, 2.5, 91, 91);

    if (def.star >= 5) {
      g.strokeStyle = 'rgba(253, 224, 71, 0.45)'; g.lineWidth = 1.6;
      g.beginPath(); g.arc(48, 48, 38, 0, Math.PI * 2); g.stroke();
    }

    const slice = getItemAtlasSlice(def.id, 'icon');
    if (slice) {
      g.drawImage(slice.img, slice.sx, slice.sy, slice.sw, slice.sh, 6, 6, 84, 84);
    } else if (def.slot === 'weapon' && def.pole==null) {
      g.save();
      g.translate(42, 54);
      g.rotate(-Math.PI * 0.25);
      if (def.weaponType === 'katana') drawKatanaVector(g, def, false, 0.84);
      else drawGreatswordVector(g, def, 0.82);
      g.restore();
    } else if(def.pole==null) {
      g.save(); g.scale(1.5, 1.5); drawArmorIconVector(g, def); g.restore();
    }

    itemIconCanvasCache[def.id] = c;
    return c;
  }

  function getItemIconHtml(itemId) {
    const j=getItemDef(itemId)?.pole;
    if(j!=null)return `<div style="width:100%;height:100%;image-rendering:pixelated;background:url('assets/ink/points.webp') ${j%7*100/6}% ${(j/7|0)*100}%/700% 200% no-repeat"></div>`;
    const i=itemCell(itemId);
    if (i<0) return '';
    return `<div style="width:100%;height:100%;image-rendering:pixelated;background:url('assets/ink/equipment.webp?v=${GAME_VERSION}') ${i%7*100/6}% ${Math.floor(i/7)*100/7}%/700% 800% no-repeat"></div>`;
  }

  function getItemIconUrl(itemId) {
    if (itemIconUrlCache[itemId]) return itemIconUrlCache[itemId];
    const c = getItemIconCanvas(itemId);
    if (!c) return '';
    try {
      const url = c.toDataURL('image/png');
      itemIconUrlCache[itemId] = url;
      return url;
    } catch (_) {
      // Fallback if local file:// canvas becomes tainted: return empty and use canvas directly where possible
      return '';
    }
  }

  function initWeaponSprites() {
    initExternalAssets();
    ALL_ITEMS_LIST.forEach((it) => {
      getItemIconUrl(it.id);
    });
  }

  // --- Storage ---
  const defaultSettings = { yardScale:'1.25',joySize: 'md', sound: 'on', music: 'on', musicVolume: '36', shake: 'on', floatText: 'on', vfxQuality: 'high' };
  let settings = { ...defaultSettings };
  let saveSlots = [null, null, null, null, null, null];
  let activeSlotIdx = -1;

  function loadStorage(key, fallback) { try { const r = localStorage.getItem(key); return r ? JSON.parse(r) : fallback; } catch (_) { return fallback; } }
  function saveStorage(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) {} }
  function buildMaxAssassinSlot() {
    const wDef = getItemDef('kt_5_yanmo');
    const aDef = getItemDef('ar_5_qilin');
    const stash = ALL_ITEMS_LIST.map((def, idx) => ({
      uid: `eq_seed_${idx + 1}_${def.id}`,
      itemId: def.id,
      locked: def.star >= 5,
      enhance: def.star >= 5 ? getMaxEnhanceLv(def.star) : 0,
      affixes: def.star >= 5 ? rollItemAffixes(def) : []
    }));
    return {
      classId: 'assassin',
      level: MAX_PLAYER_LEVEL,
      xp: 0,
      copper: 99999,
      equippedWeaponId: wDef.id,
      equippedWeaponEnhance: getMaxEnhanceLv(wDef.star),
      equippedWeaponAffixes: rollItemAffixes(wDef),
      equippedArmorId: aDef.id,
      equippedArmorEnhance: getMaxEnhanceLv(aDef.star),
      equippedArmorAffixes: rollItemAffixes(aDef),
      equipStash: stash,
      weaponTier: 4,
      artsVersion: 3,
      arts: [...schools.assassin],
      slots: [0, 2, 4, 6],
      clearedMountains: [0, 1, 2, 3, 4],
      kills: 0,
      lessonSeen: true,
      trained: true,
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
  }
  function loadAllPersistent() {
    // Retire the old skill-tree slots only. Settings and preview saves are independent.

    settings = { ...defaultSettings, ...loadStorage(SETTINGS_KEY, {}) };
    muted = settings.sound === 'off';
    const loaded = loadStorage(SAVE_SLOTS_KEY, null);
    if (Array.isArray(loaded) && loaded.length === 6) {
      saveSlots = loaded;
      let changed=false;
      for(const slot of saveSlots){
        if(!slot||slot.artsVersion>=3)continue;
        // Keep one pre-migration snapshot on this device before retiring the old skill ids.
        if(!changed)saveStorage(SAVE_SLOTS_KEY+'_before_v080',saveSlots);
        slot.arts=[];
        slot.slots=Array(4).fill(null);
        delete slot.secrets;
        slot.artsVersion=3;
        changed=true;
      }
      if(changed)saveStorage(SAVE_SLOTS_KEY,saveSlots);
    }
    syncSettingsUI(); syncHUDToggles();
  }
  function persistActiveSlot() {
    if (activeSlotIdx < 0 || activeSlotIdx >= 6 || !saveSlots[activeSlotIdx]) return;
    const slot = saveSlots[activeSlotIdx];
    if (player) {
      slot.level = player.level || 1;
      slot.xp = player.xp || 0;
      slot.copper = player.copper || 0;
      slot.equippedWeaponId = player.equippedWeaponId || DEFAULT_WEAPON_ID[player.classId];
      slot.equippedWeaponEnhance = player.equippedWeaponEnhance || 0;
      slot.equippedWeaponAffixes = Array.isArray(player.equippedWeaponAffixes) ? player.equippedWeaponAffixes.map(a => ({ ...a })) : [];
      slot.equippedArmorId = player.equippedArmorId || null;
      slot.equippedArmorEnhance = player.equippedArmorEnhance || 0;
      slot.equippedArmorAffixes = Array.isArray(player.equippedArmorAffixes) ? player.equippedArmorAffixes.map(a => ({ ...a })) : [];
      slot.equipStash = Array.isArray(player.equipStash) ? player.equipStash.map(it => ({ uid: it.uid, itemId: it.itemId, locked: !!it.locked, enhance: it.enhance || 0, affixes: Array.isArray(it.affixes) ? it.affixes.map(a => ({ ...a })) : [] })) : [];
      slot.weaponTier = Math.max(0, (getEquippedWeapon(player).star || 1) - 1);
slot.artsVersion=3;slot.arts=[...player.arts];slot.slots=[...(lesson?.original||player.slots)];
      slot.kills = Math.max(slot.kills || 0, kills);
    }
    slot.updatedAt = Date.now();
    saveStorage(SAVE_SLOTS_KEY, saveSlots);
  }

  // --- Web Audio SFX ---
  let audioCtx = null, muted = false;
  // One looping track across menus, floors and retries, independent of combat SFX.
  let musicTrack, musicUnlocked=false;
  function syncMusic(){
    const level=Number(settings.musicVolume);
    if(!musicUnlocked || settings.music==='off' || document.hidden){
      musicTrack?.pause();
      return;
    }
    if(!musicTrack){
      musicTrack=new Audio('assets/ink/river.mp3');
      musicTrack.loop=true;
    }
    musicTrack.volume=Number.isFinite(level)?Math.min(1,Math.max(0,level/100)):.36;
    if(musicTrack.paused)musicTrack.play().catch(err=>{
      // A deliberate pause while loading is not an autoplay failure.
      if(err.name!=='AbortError')musicUnlocked=false;
    });
  }
  function unlockMusic(){
    if(musicUnlocked)return;
    musicUnlocked=true;
    syncMusic();
  }
  document.addEventListener('click',unlockMusic,true);
  document.addEventListener('keydown',unlockMusic,true);
  document.addEventListener('visibilitychange',syncMusic);
  window.addEventListener('pagehide',()=>musicTrack?.pause());
  window.addEventListener('pageshow',syncMusic);
  function initAudio() {
    if (!audioCtx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) audioCtx = new AC(); }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  }
  function playTone(freq, endFreq, dur, type = 'sine', vol = 0.08) {
    if (muted || !audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== freq) osc.frequency.exponentialRampToValueAtTime(Math.max(30, endFreq), now + dur);
    gain.gain.setValueAtTime(vol, now); gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(now); osc.stop(now + dur);
  }
  const SFX = {
    shoot: () => playTone(520, 220, 0.06, 'triangle', 0.045),
    heavySwing: () => { playTone(210, 75, 0.16, 'sawtooth', 0.07); playTone(120, 50, 0.18, 'triangle', 0.06); },
    parry: () => { playTone(1480, 2200, 0.11, 'triangle', 0.09); setTimeout(() => playTone(1120, 1680, 0.14, 'sine', 0.08), 45); },
    block: () => { playTone(320, 140, 0.10, 'square', 0.065); playTone(520, 260, 0.08, 'triangle', 0.05); },
    shieldClang: () => { playTone(420, 190, 0.09, 'square', 0.06); playTone(860, 440, 0.07, 'triangle', 0.045); },
    shieldBreak: () => { playTone(680, 120, 0.22, 'sawtooth', 0.085); playTone(320, 80, 0.24, 'square', 0.06); },
    alert: () => { playTone(660, 990, 0.08, 'triangle', 0.075); setTimeout(() => playTone(990, 1320, 0.12, 'sine', 0.07), 70); },
    doorSeal: () => { playTone(140, 55, 0.25, 'sawtooth', 0.08); playTone(90, 45, 0.28, 'triangle', 0.07); },
    spring: () => { playTone(440, 880, 0.18, 'sine', 0.065); setTimeout(() => playTone(660, 1180, 0.22, 'sine', 0.06), 110); },
    katanaDraw: () => { playTone(1280, 420, 0.14, 'sawtooth', 0.065); playTone(1960, 880, 0.12, 'sine', 0.05); },
    sheathClick: () => playTone(980, 1480, 0.09, 'sine', 0.06),
    sheathFull: () => { playTone(1320, 1760, 0.16, 'sine', 0.075); setTimeout(() => playTone(1760, 2093, 0.18, 'triangle', 0.07), 80); },
    hit: () => playTone(190, 90, 0.05, 'square', 0.028),
    kill: () => playTone(320, 620, 0.08, 'sine', 0.048),
    hurt: () => playTone(140, 55, 0.18, 'sawtooth', 0.085),
    slash: () => { playTone(720, 150, 0.16, 'sawtooth', 0.065); playTone(360, 95, 0.18, 'triangle', 0.055); },
    thunder: () => { playTone(980, 110, 0.22, 'sawtooth', 0.07); playTone(220, 45, 0.25, 'square', 0.055); },
    array: () => playTone(260, 520, 0.22, 'sine', 0.055),
    upgrade: () => { playTone(523, 523, 0.1, 'sine', 0.065); setTimeout(() => playTone(659, 659, 0.1, 'sine', 0.065), 70); setTimeout(() => playTone(784, 1046, 0.18, 'triangle', 0.075), 140); },
    execute: () => { playTone(150, 55, 0.35, 'sawtooth', 0.09); setTimeout(() => playTone(880, 220, 0.28, 'sawtooth', 0.085), 220); setTimeout(() => playTone(1320, 1760, 0.38, 'triangle', 0.09), 650); },
    secret: () => { playTone(587, 880, 0.12, 'sine', 0.07); setTimeout(() => playTone(880, 1174, 0.2, 'triangle', 0.08), 110); }
  };

  // --- Global State ---
  const SPEED_STEPS = [1, 1.5, 2, 3];
  let speedIndex = 0, gameSpeed = 1;
  let viewW = window.innerWidth, viewH = window.innerHeight, dpr = Math.min(window.devicePixelRatio || 1, 3);
  let state = 'start', settingsReturnState = 'start', equipReturnState = 'playing';
  let saveSelectPurpose = 'solo', coopReturnState = 'start';
  let selectedStashUid = null, nextItemUid = 1;
  let forgeSelectedTarget=null;

  let animId = null, lastTime = 0, worldMapAnimT = 0;



  const runDifficulty = 'normal';

  let player = null;
  let camera = { x: 0, y: 0, shake: 0 };
  let currentMountainIdx = 0, currentFloor = 1, dungeon = null, activeInteractable = null;
  let elapsedTime = 0, kills = 0, bannerTimer = 0, nextEnemyUid = 1;
  let executionState = null, bossIntroState = null, stealthKillState = null;
  let stealthTarget = null;

  let nextArrow=0;
  let enemies = [], spawnTelegraphs = [], bullets = [], enemyBullets = [];
  let drops = [], particles = [], floatTexts = [], vfx = [], afterimages = [];

  let assassinHold = false, assassinHoldTime = 0;
  let warriorAtkHold = false, warriorAtkHoldTime = 0, warriorDefHold = false;
  const warriorDefDrag = { pointerId: null, originX: 0, originY: 0, active: false };
  const warriorAtkDrag = { pointerId: null, originX: 0, originY: 0, active: false };
  const assassinAtkDrag = { pointerId: null, originX: 0, originY: 0, active: false };
  const mouse = { x: 0, y: 0, active: false, leftDown: false, rightDown: false };
  let moveInputAngle = null;
  const keys = {};
  const joyMove = { id: null, baseX: 96, baseY: 300, knobX: 96, knobY: 300, vx: 0, vy: 0, radius: 52, active: false };

  const COOP_PREFIX = 'mfzc-v080-';
  const COOP_MAX_PLAYERS = 4;
  const ALLY_COLORS = ['#38bdf8', '#4ade80', '#c084fc', '#fb923c'];
  const coop = { active: false, role: null, peer: null, conns: new Map(), hostConn: null, myId: 'P1', roomCode: '', myClassId: 'warrior', diff: 'normal', connected: false, stateTimer: 0, worldTimer: 0, roster: [] };
  const allies = new Map();
  function isCoopLive() {
    if (!coop.active || !coop.connected) return false;
    return coop.role === 'host' ? coop.conns.size > 0 : !!coop.hostConn;
  }
  function isCoopHost() { return isCoopLive() && coop.role === 'host'; }
  function isCoopGuest() { return isCoopLive() && coop.role === 'guest'; }
  function getCoopPlayerCount() {
    if (!isCoopLive()) return 1;
    const n = coop.role === 'host' ? (1 + coop.conns.size) : Math.max(2, 1 + allies.size);
    return Math.max(1, Math.min(COOP_MAX_PLAYERS, n));
  }
  function isAllPlayersDowned() {
    if (!player || !player.downed) return false;
    for (const a of allies.values()) { if (a && !a.downed) return false; }
    return true;
  }
  function coopSend(msg, excludePeerId = null) {
    if (!coop.connected) return;
    if(dungeon&&['field_end','art_pose','art_fx','p_vfx','art_status','p_state','team_wipe','paid_return','ally_hit','enemy_killed','supply_drop','supply_hit','entrance','sync_floor'].includes(msg.type)&&msg.trip==null)msg={...msg,trip:dungeon.trip};
    if (coop.role === 'host') {
      for (const [pid, c] of coop.conns.entries()) {
        if (excludePeerId && pid === excludePeerId) continue;
        try { if (c && c.open) c.send(msg); } catch (_) {}
      }
    } else if (coop.hostConn) {
      try { if (coop.hostConn.open) coop.hostConn.send(msg); } catch (_) {}
    }
  }
  function coopSendTo(peerId, msg) {
    if (coop.role === 'host') {
      const c = coop.conns.get(peerId);
      try { if (c && c.open) c.send(msg); } catch (_) {}
    } else if (coop.hostConn) {
      try { if (coop.hostConn.open) coop.hostConn.send(msg); } catch (_) {}
    }
  }
  function sendCoopVfx(v) {
    if (!isCoopLive() || !v) return;
    coopSend({ type: 'p_vfx', fromId: coop.myId, kind: v.type, variant: v.variant || 0, swingDir: v.swingDir || 1, x: Math.round(v.x), y: Math.round(v.y), angle: +(v.angle || 0).toFixed(2), radius: Math.round(v.radius || 0), arc: +(v.arc || 0).toFixed(2), len: Math.round(v.len || 0), color: v.color || '#d97706', color2: v.color2 || '#be185d', life: v.life || 0.24 });
  }

  function getMaxAliveCap() {
    return 5 + (getCoopPlayerCount() - 1);
  }
  const ARCHER_WEIGHT = 0.08;
  function reinforcementType(roll, shields, archers) {
    // Each class owns an independent interval. Filled slots go to infantry.
    if (roll < 0.30) return shields < 2 ? 'shield' : 'soldier';
    if (roll < 0.30 + ARCHER_WEIGHT && archers < 3) return 'archer';
    return 'soldier';
  }
  function getHiddenRoomQuota() { return 15 + currentMountainIdx * 5; }
  function getWeaponVisualTier(tier = null) {
    if (tier !== null && tier !== undefined) return Math.min(4, Math.max(0, tier));
    return player ? Math.max(0, (getEquippedWeapon(player).star || 1) - 1) : 0;
  }
  function getWeaponDmgScale() { return 1; }

  function recalcPlayerStats(p = player, preserveHpRatio = true) {
    if (!p) return;
    const cls = CLASSES[p.classId] || CLASSES.warrior;
    const wDef = getEquippedWeapon(p);
    const aDef = getEquippedArmor(p);
    const wEnh = p.equippedWeaponEnhance || 0;
    const aEnh = p.equippedArmorEnhance || 0;
    const wSt = getEnhancedItemStats(wDef, wEnh);
    const aSt = aDef ? getEnhancedItemStats(aDef, aEnh) : { hp: 0, def: 0 };
    const lv = Math.max(1, Math.min(MAX_PLAYER_LEVEL, p.level || 1));
    const lvGain = lv - 1;
    const prevMax = p.maxHp || cls.hp;
    const ratio = prevMax > 0 ? Math.min(1, Math.max(0, (p.hp || prevMax) / prevMax)) : 1;

    // Aggregate 5-star weapon & armor main affixes (scaled with enhance level!)
    const afW = { atkSpd: 0, dmgPct: 0, critChance: 0, critMult: 0, reachMult: 0, knockback: 0 };
    if (wDef.star >= 5 && Array.isArray(p.equippedWeaponAffixes)) {
      for (const af of p.equippedWeaponAffixes) {
        const m = WEAPON_AFFIX_POOL[af.key];
        if (m) afW[af.key] += getAffixScaledVal('weapon', af, wEnh) * m.scale;
      }
    }
    const afA = { defPct: 0, hpPct: 0, moveSpeed: 0, thorns: 0 };
    if (aDef && aDef.star >= 5 && Array.isArray(p.equippedArmorAffixes)) {
      for (const af of p.equippedArmorAffixes) {
        const m = ARMOR_AFFIX_POOL[af.key];
        if (m) afA[af.key] += getAffixScaledVal('armor', af, aEnh) * m.scale;
      }
    }

    const tb = p.runTempBuffs || { dmgPct: 0, hpPct: 0, critChance: 0, critMult: 0, moveSpeed: 0, atkSpd: 0, defAdd: 0, thornsAdd: 0 };
    p.level = lv;
    p.weaponTier = Math.max(0, (wDef.star || 1) - 1);
    const baseMaxHp = cls.hp + lvGain * (cls.id === 'warrior' ? 6 : cls.id==='lancer'?5:4) + aSt.hp;
    p.maxHp = Math.round(baseMaxHp * (1 + afA.hpPct + (tb.hpPct || 0)));
    if (preserveHpRatio) p.hp = Math.min(p.maxHp, Math.max(1, Math.round(p.maxHp * ratio)));
    else p.hp = p.maxHp;

    p.dmgBase = (wSt.dmg || cls.dmgBase) + lvGain * 1;
    p.dmgMult = +(1 + (aDef && aDef.dmgMult ? aDef.dmgMult : 0) + afW.dmgPct + (tb.dmgPct || 0)).toFixed(3);
    const baseDef = (cls.defense || 0) + Math.floor(lvGain/(cls.id==='warrior'?3:4)) + aSt.def + (tb.defAdd || 0);
    p.defense = +(baseDef * (1 + afA.defPct)).toFixed(1);
    p.critChance = Math.min(0.95, +(cls.critChance + lvGain * 0.004 + (wDef.critChance || 0) + (aDef && aDef.critChance ? aDef.critChance : 0) + afW.critChance + (p.bellCritBonus || 0) + (tb.critChance || 0)).toFixed(4));
    p.critMult = +(1.50 + (wDef.critMult || 0) + afW.critMult + (tb.critMult || 0)).toFixed(2);
    p.atkSpdMult = +(1 + (wDef.atkSpd || 0) + (aDef && aDef.atkSpd ? aDef.atkSpd : 0) + afW.atkSpd + (tb.atkSpd || 0)).toFixed(3);
    p.moveSpeed = Math.round(cls.moveSpeed + afA.moveSpeed + (tb.moveSpeed || 0));
    p.reachMult = +(1 + (wDef.reachMult || 0) + afW.reachMult).toFixed(3);
    p.knockbackMult = +(1 + afW.knockback).toFixed(3);
    p.thornsPct = Math.min(0.60, +(afA.thorns + (tb.thornsAdd || 0)).toFixed(3));
  }

  function grantPlayerXp(amount) {
    if (!player || amount <= 0 || player.level >= MAX_PLAYER_LEVEL) return;
    player.xp = (player.xp || 0) + amount;
    let leveled = false, unlockedStar = 0;
    while (player.level < MAX_PLAYER_LEVEL) {
      const need = getXpNeeded(player.level);
      if (player.xp < need) break;
      player.xp -= need;
      const oldMaxStar = getMaxUnlockedStar(player.level);
      player.level++;
      leveled = true;
      const newMaxStar = getMaxUnlockedStar(player.level);
      if (newMaxStar > oldMaxStar) unlockedStar = newMaxStar;
      recalcPlayerStats(player, true);
      if (!(player.noHealTimer > 0)) player.hp = Math.min(player.maxHp, player.hp + Math.round(player.maxHp * 0.20));
    }
    if (player.level >= MAX_PLAYER_LEVEL) player.xp = 0;
    if (leveled) {
      SFX.upgrade();
      vfx.push({ type: 'ring', x: player.x, y: player.y, r: 10, maxR: 125, color: '#fbbf24', life: 0.52, maxLife: 0.52, lineW: 4 });
      addParticles(player.x, player.y, '#fde047', 16, 180, { kind:'shard' });
      showStatus(`升级！Lv.${player.level} 全属性提升`);
      if (unlockedStar > 0) showBanner(`修为突破 Lv.${player.level} · 解锁 ${unlockedStar}★ 兵甲穿戴！`, 2.2);
      persistActiveSlot();
    }
  }

  function rollEquipIdByExactStar(star) {
    const s = Math.max(1, Math.min(5, star));
    const pool = ITEMS_BY_STAR[s] || ITEMS_BY_STAR[1];
    return pool[Math.floor(Math.random() * pool.length)].id;
  }

  function rollWeightedEquipId(lv = 1) {
    // 5-star NEVER drops from normal weighted pool! Max normal pool star is capped at 4-star!
    const maxStar = Math.min(4, getMaxUnlockedStar(lv));
    if (maxStar <= 1) return rollEquipIdByExactStar(1);
    if (Math.random() < 0.40) return rollEquipIdByExactStar(maxStar);
    let totalW = 0;
    const weights = [];
    for (let s = 1; s < maxStar; s++) { const w = s; weights.push({ s, w }); totalW += w; }
    let r = Math.random() * totalW;
    for (const entry of weights) { r -= entry.w; if (r <= 0) return rollEquipIdByExactStar(entry.s); }
    return rollEquipIdByExactStar(maxStar - 1);
  }

  function addItemToStash(itemId, enhance = 0, affixes = null) {
    if (!player) return { ok: false, reason: 'no_player' };
    const def = getItemDef(itemId);
    if (!def) return { ok: false, reason: 'invalid' };
    if (!Array.isArray(player.equipStash)) player.equipStash = [];
    if (player.equipStash.length >= MAX_STASH_SLOTS) return { ok: false, reason: 'full', def };
    const clampedEnh = Math.max(0, Math.min(getMaxEnhanceLv(def.star), enhance || 0));
    const finalAffixes = def.star >= 5 ? (Array.isArray(affixes) && affixes.length >= 3 ? affixes.map(a => ({ ...a })) : rollItemAffixes(def)) : [];
    const entry = { uid: `eq_${++nextItemUid}_${Math.random().toString(36).slice(2, 6)}`, itemId: def.id, locked: def.star >= 5, enhance: clampedEnh, affixes: finalAffixes };
    player.equipStash.push(entry);
    persistActiveSlot();
    return { ok: true, entry, def };
  }

  function spawnGroundEquipDrop(x, y, itemId, pickupDelay = 0.25, enhance = 0, affixes = null) {
    const def = getItemDef(itemId);
    if (!def) return;
    const clampedEnh = Math.max(0, Math.min(getMaxEnhanceLv(def.star), enhance || 0));
    const finalAffixes = def.star >= 5 ? (Array.isArray(affixes) && affixes.length >= 3 ? affixes.map(a => ({ ...a })) : rollItemAffixes(def)) : [];
    const drop={ x, y, type: 'equip', itemId: def.id, enhance: clampedEnh, affixes: finalAffixes, star: def.star, color: STAR_META[def.star].color, life: 120, pickupDelay };
    drops.push(drop);return drop;
  }

  function getJoyRadius() {
    const base = Math.max(42, Math.min(58, Math.min(viewW, viewH) * 0.135));
    const preset = settings.joySize === 'sm' ? 0.82 : settings.joySize === 'lg' ? 1.18 : 1;
    const custom = (typeof control !== 'undefined' && control?.sizes?.joy) ? control.sizes.joy : 1;
    return Math.round(base * preset * custom);
  }
  function layoutJoysticks() {
    const r = getJoyRadius();
    joyMove.radius = r;
    if (!joyMove.active) {
      const jp = typeof control !== 'undefined' ? control?.positions?.joy : null;
      joyMove.baseX = jp ? Math.max(r + 8, Math.min(viewW - r - 8, jp[0] * viewW)) : Math.max(r + 28, viewW * 0.11);
      joyMove.baseY = jp ? Math.max(r + 8, Math.min(viewH - r - 8, jp[1] * viewH)) : viewH - Math.max(r + 24, viewH * 0.18);
      joyMove.knobX = joyMove.baseX; joyMove.knobY = joyMove.baseY;
    }
  }
  function resize() {
    viewW = window.innerWidth; viewH = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.floor(viewW * dpr); canvas.height = Math.floor(viewH * dpr);
    canvas.style.width = viewW + 'px'; canvas.style.height = viewH + 'px';
    hudCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    sizeStage();
    worldMapCanvas.width = Math.floor(viewW * dpr); worldMapCanvas.height = Math.floor(viewH * dpr);
    wmCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    layoutJoysticks();
  }

  function createPlayer(classId = 'warrior') {
    const cls = CLASSES[classId] || CLASSES.warrior;
    const p = {
      classId: cls.id, weaponTier: 0, x: 0, y: 0, r: 15,
      level: 1, xp: 0, copper: 0, bellCritBonus: 0, reachMult: 1,
      hp: cls.hp, maxHp: cls.hp, shieldHp: 0,
      moveSpeed: cls.moveSpeed, dmgBase: cls.dmgBase, dmgMult: 1, dmgTakenMult: cls.dmgTakenMult,
      defense: cls.defense || 0, hpRegen: cls.hpRegen || 0, noHealTimer: 0, atkSpdMult: 1,
      fireRate: cls.fireRate, fireCd: 0, critChance: cls.critChance, critMult: 1.50,
      aimAngle: 0, weaponSwingAnim: 0, swingDir: 1, comboStep: -1,
      isSheathed: false, sheathTime: 0, sheathMaxNotified: false, sheathRootNotified: false,

      isWarriorCharging: false, warriorChargeTime: 0, warriorChargeNotified: false,
      warriorSpinTimer: 0, warriorSpinTotal: 0.48, warriorSpinHitsDone: 0, warriorSpinStartAngle: 0,
      warriorSpinDmgMult: 1,
      isBlocking: false, blockTime: 0, blockCd: 0, blockFlashTimer: 0,

      runTempBuffs: { dmgPct: 0, hpPct: 0, critChance: 0, critMult: 0, moveSpeed: 0, atkSpd: 0, defAdd: 0, thornsAdd: 0 },
      invuln: 0, hitInvulnByEnemy: {}, isStealth: false, curActualSpeed: 0,
      downed: false, revivingAlly: false, reviveTimer: 0,
      potions: 0, potionCd: 0,
      equippedWeaponId: DEFAULT_WEAPON_ID[cls.id] || 'gs_1_xuantie',
      equippedWeaponEnhance: 0,
      equippedWeaponAffixes: [],
      equippedArmorId: null,
      equippedArmorEnhance: 0,
      equippedArmorAffixes: [],
      knockbackMult: 1, thornsPct: 0, isQinggong: false, faceDir: 1,
      equipStash: [],
      arts:[], slots:[null,null,null,null],  kit:newKit()
    };
    recalcPlayerStats(p, false);
    return p;
  }

  // --- Open-Space Mountain-Themed Indoor Obstacles (操作空间 > 美观 >>> 对称; Max 2 Curtains in Combat Rooms ONLY) ---
  function buildRoomObstacles(r, mIdx = currentMountainIdx) {
    const obs = [];
    const cx = r.cx, cy = r.cy;
    const mtTheme = (MOUNTAINS[mIdx] && MOUNTAINS[mIdx].theme) ? MOUNTAINS[mIdx].theme : { kind: 'bamboo' };
    const mKind = mtTheme.kind || 'bamboo';
    const propByMount = { bamboo: 'urn', frost: 'ice_crystal', temple: 'urn', cliff: 'sword_stele', palace: 'crimson_pillar' };
    const sigProp = propByMount[mKind] || 'pillar';
    const hw = r.w * 0.5, hh = r.h * 0.5;

    if (r.type === 'normal') {
      // Wide-open central fighting floor! Obstacles sit along flanks/corners for stealth & kiting without choking movement.
      const pat=r.layout;
      if (pat === 0) {
        obs.push({ shape: 'circle', kind: sigProp, x: cx - hw * 0.66, y: cy - hh * 0.62, r: 17 });
        obs.push({ shape: 'circle', kind: sigProp, x: cx + hw * 0.68, y: cy + hh * 0.60, r: 17 });
        obs.push({ shape: 'circle', kind: 'lantern', x: cx + hw * 0.72, y: cy - hh * 0.64, r: 13 });
        obs.push({ shape: 'circle', kind: 'bamboo', passable: true, x: cx - hw * 0.56, y: cy + hh * 0.24, r: 28 });
        obs.push({ shape: 'circle', kind: 'bamboo', passable: true, x: cx + hw * 0.54, y: cy - hh * 0.18, r: 28 });
      } else if (pat === 1) {
        // One short offset lattice screen on an edge + open center
        obs.push({ shape: 'rect', kind: 'screen', x: cx - 54, y: cy - hh * 0.56, w: 108, h: 16 });
        obs.push({ shape: 'circle', kind: sigProp, x: cx - hw * 0.68, y: cy + hh * 0.60, r: 17 });
        obs.push({ shape: 'circle', kind: sigProp, x: cx + hw * 0.66, y: cy + hh * 0.56, r: 17 });
        obs.push({ shape: 'circle', kind: 'bamboo', passable: true, x: cx - hw * 0.60, y: cy - hh * 0.14, r: 28 });
        obs.push({ shape: 'circle', kind: 'bamboo', passable: true, x: cx + hw * 0.60, y: cy + hh * 0.16, r: 28 });
      } else if (pat === 2) {
        obs.push({ shape: 'rect', kind: 'screen', x: cx + hw * 0.42, y: cy - 48, w: 16, h: 96 });
        obs.push({ shape: 'circle', kind: sigProp, x: cx - hw * 0.66, y: cy - hh * 0.58, r: 17 });
        obs.push({ shape: 'circle', kind: 'lantern', x: cx - hw * 0.64, y: cy + hh * 0.62, r: 13 });
        obs.push({ shape: 'circle', kind: 'bamboo', passable: true, x: cx - hw * 0.22, y: cy - hh * 0.52, r: 28 });
        obs.push({ shape: 'circle', kind: 'bamboo', passable: true, x: cx + hw * 0.18, y: cy + hh * 0.54, r: 28 });
      } else {
        obs.push({ shape: 'circle', kind: sigProp, x: cx - hw * 0.68, y: cy - hh * 0.56, r: 17 });
        obs.push({ shape: 'circle', kind: sigProp, x: cx + hw * 0.68, y: cy - hh * 0.56, r: 17 });
        obs.push({ shape: 'circle', kind: 'lantern', x: cx - hw * 0.66, y: cy + hh * 0.64, r: 13 });
        obs.push({ shape: 'circle', kind: 'lantern', x: cx + hw * 0.66, y: cy + hh * 0.64, r: 13 });
        obs.push({ shape: 'circle', kind: 'bamboo', passable: true, x: cx - hw * 0.58, y: cy + hh * 0.08, r: 28 });
        obs.push({ shape: 'circle', kind: 'bamboo', passable: true, x: cx + hw * 0.58, y: cy - hh * 0.08, r: 28 });
      }
    } else if (r.type === 'boss') {
      // Grand spacious Boss Hall: perimeter pillars far near corners so Boss dashes & kiting have huge room!
      const ox = hw * 0.72, oy = hh * 0.68;
      [[-ox, -oy], [ox, -oy], [-ox, oy], [ox, oy]].forEach(([dx, dy]) => obs.push({ shape: 'circle', kind: mKind === 'frost' ? 'ice_crystal' : (mKind === 'cliff' ? 'sword_stele' : 'crimson_pillar'), x: cx + dx, y: cy + dy, r: 20 }));
      [[-hw * 0.72, 0], [hw * 0.72, 0]].forEach(([dx, dy]) => obs.push({ shape: 'circle', kind: 'bamboo', passable: true, x: cx + dx, y: cy + dy, r: 28 }));
    } else if (r.type === 'spawn') {
      for(const side of [-1,1])obs.push({shape:'circle',kind:'rock',x:cx+side*(hw-46),y:r.y+39,r:30});

    } else {
      // Harmless & Chest rooms: open centers; spacious corners with mountain signature decor
      const ox = hw * 0.70, oy = hh * 0.66;
      [[-ox, -oy], [ox, -oy], [-ox, oy], [ox, oy]].forEach(([dx, dy]) => obs.push({ shape: 'circle', kind: sigProp === 'crimson_pillar' ? 'urn' : sigProp, x: cx + dx, y: cy + dy, r: 15 }));
    }
    if(r.type!=='spawn'){
      for(const side of [-1,1])obs.push({shape:'circle',kind:'rock',x:cx+side*(hw-46),y:r.y+39,r:30});
    }
    if(r.type==='furnace')obs.push({shape:'circle',kind:'stove',x:cx,y:cy-10,r:31});
    // Soft breakables do not trap dashes or invalidate the navigation mesh.
    const slots=[[-1,-1],[1,-1],[-1,1],[1,1]];
    const n=r.type==='normal'?3:r.type==='spawn'?2:1;
    for(let i=0;i<n;i++){
      const [sx,sy]=slots[(i+(r.type==='normal'?r.layout:r.id)+mIdx)%4];
      obs.push({kind:'supply',id:i,x:cx+sx*(hw-89),y:cy+sy*(hh-78),r:18,passable:true,shape:'circle'});
    }
    return obs;
  }

  // Precompute 24px Navigation Grid per room for robust BFS pathfinding around obstacles
  function buildRoomNavGrid(r) {
    const cell = 24;
    const cols = Math.max(4, Math.floor(r.w / cell));
    const rows = Math.max(4, Math.floor(r.h / cell));
    const blocked = new Uint8Array(cols * rows);
    for (let gy = 0; gy < rows; gy++) {
      for (let gx = 0; gx < cols; gx++) {
        const wx = r.x + (gx + 0.5) * cell;
        const wy = r.y + (gy + 0.5) * cell;
        if (wx < r.x + 18 || wx > r.x + r.w - 18 || wy < r.y + 18 || wy > r.y + r.h - 18 || pointHitsObstacle(wx, wy, 17, r)) {
          blocked[gy * cols + gx] = 1;
        }
      }
    }
    r.navGrid = { cell, cols, rows, blocked };
  }

  function pointHitsObstacle(x, y, radius, room) {
    if (!room || !room.obstacles) return false;
    for (const o of room.obstacles) {
      if (o.passable) continue;
      if (o.shape === 'circle') {
        const dx = x - o.x, dy = y - o.y, rr = o.r + radius;
        if (dx * dx + dy * dy < rr * rr) return true;
      } else {
        const cx = Math.max(o.x, Math.min(x, o.x + o.w));
        const cy = Math.max(o.y, Math.min(y, o.y + o.h));
        const dx = x - cx, dy = y - cy;
        if (dx * dx + dy * dy < radius * radius) return true;
      }
    }
    return false;
  }

  function isPointInBambooCover(x, y, room) {
    if (!room || !room.obstacles) return false;
    for (const o of room.obstacles) {
      if (o.kind !== 'bamboo') continue;
      const dx = x - o.x, dy = y - o.y;
      if (dx * dx + dy * dy <= (o.r + 6) * (o.r + 6)) return true;
    }
    return false;
  }

  function getEnemyVisionRange(e) {
    return e && e.type === 'archer' ? 146 : 118;
  }

  function hasLineOfSight(x1, y1, x2, y2, room) {
    if (!room || !room.obstacles || room.obstacles.length === 0) return true;
    const steps = 10;
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      if (pointHitsObstacle(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, 4, room)) return false;
    }
    return true;
  }

  // =========================================================================
  // --- DUNGEON GENERATOR (10 Rooms: 1 Spawn + 4 Normal + 4 Harmless + 1 Boss)
  // =========================================================================
  const roomGrid=()=>({CELL_X:1030,CELL_Y:947,CORR_W:132});
  function generateDungeonFloor(mountainIdx, floorNum) {
    const courtyardSeed=Math.floor(Math.random()*4);
    const {CELL_X,CELL_Y,CORR_W}=roomGrid(mountainIdx);
    const mt = MOUNTAINS[mountainIdx] || MOUNTAINS[0];
    // Per mountain: +1 normal room AND +1 harmless room; +1 bonus random harmless room per floor (M1: 4+5, M2: 5+6, ...)
    const normalCount = 4 + mountainIdx;
    const harmlessCount = 5 + mountainIdx;
    const totalNodes = 2 + normalCount + harmlessCount;

    const normalNamePool = [
      '竹影前庭', '演武荒院', '幽廊哨所', '镇岳外垣', '松涛校场', '北坡暗哨',
      '南岭石阵', '寒云关隘', '断魂长廊', '玄铁武堂', '潜龙侧殿', '青石演阵',
      '苍穹古驿', '铁甲戍厅', '墨渊回廊', '凌风剑阁'
    ];
    const harmlessMeta = {
      spring:     ['灵泉回春池', '翠微灵泉', '天池圣泉', '玉液寒泉'],
      apothecary: ['济世药庐', '百草药阁', '丹鼎药房', '回春丹堂'],
      furnace:['铸魂堂'],
      bell:       ['古钟静心亭', '青铜古钟台', '听涛钟台', '镇魂古钟阁']
    };
    const spawnNames = ['山门歇脚亭', '雪阶驿亭', '古刹山门', '孤崖歇坪', '赤霄前亭'];

    // Procedural random branching grid tree (shuffled every run! Boss can appear at ANY far branch!)
    const occupied = new Map();
    const nodes = [];
    const edges = [];
    const addNode = (gx, gy, parentIdx) => {
      const id = nodes.length;
      nodes.push({ id, gx, gy, deg: 0, dist: parentIdx >= 0 ? nodes[parentIdx].dist + 1 : 0, parent: parentIdx });
      occupied.set(`${gx},${gy}`, id);
      if (parentIdx >= 0) {
        edges.push([parentIdx, id]);
        nodes[parentIdx].deg++;
        nodes[id].deg++;
      }
      return id;
    };

    // The first mountain opens north through the actual gate.
    addNode(0, 0, -1);
    const firstDirX = Math.random() < 0.72 ? 1 : -1;
    if(mountainIdx===0)addNode(0,-1,0);else addNode(firstDirX, 0, 0);

    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    let guardIter = 0;
    while (nodes.length < totalNodes && guardIter < 400) {
      guardIter++;
      // Expand from existing non-spawn nodes (keep spawn clean with single entry corridor!)
      const candidates = [];
      for (let i = 1; i < nodes.length; i++) {
        const nd = nodes[i];
        if (nd.deg >= 3) continue;
        for (const [dx, dy] of dirs) {
          const nx = nd.gx + dx, ny = nd.gy + dy;
          if (occupied.has(`${nx},${ny}`)) continue;
          // Slight anti-clump check: prefer cells with fewer already-occupied neighbors
          let adjCount = 0;
          for (const [ax, ay] of dirs) if (occupied.has(`${nx + ax},${ny + ay}`)) adjCount++;
          const weight = (adjCount <= 1 ? 5 : (adjCount === 2 ? 2 : 1)) + (nd.deg === 1 ? 2 : 0);
          candidates.push({ parent: i, nx, ny, weight });
        }
      }
      if (candidates.length === 0) break;
      let totalW = 0; for (const c of candidates) totalW += c.weight;
      let rPick = Math.random() * totalW, chosen = candidates[candidates.length - 1];
      for (const c of candidates) { rPick -= c.weight; if (rPick <= 0) { chosen = c; break; } }
      addNode(chosen.nx, chosen.ny, chosen.parent);
    }

    // Pick Boss Room from far leaf nodes (deg === 1, dist >= 2, and has at least 1 free adjacent grid cell for Floor 3 Chest Room!)
    const hasFreeNeighbor = (nd) => dirs.some(([dx, dy]) => !occupied.has(`${nd.gx + dx},${nd.gy + dy}`));
    const leafNodes = nodes.filter(nd => nd.id > 1 && nd.deg === 1 && hasFreeNeighbor(nd));
    let bossPool = leafNodes.filter(nd => nd.dist >= 3);
    if (bossPool.length === 0) bossPool = leafNodes;
    if (bossPool.length === 0) bossPool = nodes.filter(nd => nd.id > 1 && hasFreeNeighbor(nd));
    bossPool.sort((a, b) => b.dist - a.dist);
    const topSlice = bossPool.slice(0, Math.max(1, Math.min(3, bossPool.length)));
    const bossNode = topSlice[Math.floor(Math.random() * topSlice.length)];

    // Assign room types: 0=spawn, 1=normal (first combat hall), bossNode=boss, rest randomly distributed among remaining normal & harmless
    const typeById = new Array(nodes.length).fill('normal');
    typeById[0] = 'spawn';
    typeById[1] = 'normal';
    typeById[bossNode.id] = 'boss';

    const restIds = nodes.filter(nd => nd.id !== 0 && nd.id !== 1 && nd.id !== bossNode.id).map(nd => nd.id);
    for (let i = restIds.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = restIds[i]; restIds[i] = restIds[j]; restIds[j] = tmp;
    }
    const harmlessTypes = ['spring', 'apothecary', 'furnace', 'bell'];
    const harmlessDeck = [...harmlessTypes];
    while(harmlessDeck.length<harmlessCount)harmlessDeck.push(['bell','spring','apothecary'][Math.floor(Math.random()*3)]);
    for (let i = harmlessDeck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = harmlessDeck[i]; harmlessDeck[i] = harmlessDeck[j]; harmlessDeck[j] = tmp;
    }
    // Prefer placing harmless rooms slightly more often on leaves, normal rooms on corridors, while still shuffled!
    const leafRest = restIds.filter(id => nodes[id].deg === 1);
    const midRest = restIds.filter(id => nodes[id].deg > 1);
    const orderedRest = [...leafRest, ...midRest];
    for (let i = 0; i < orderedRest.length; i++) {
      const id = orderedRest[i];
      if (i < harmlessDeck.length) typeById[id] = harmlessDeck[i];
      else typeById[id] = 'normal';
    }

    const shuffledNormals = [...normalNamePool].sort(() => Math.random() - 0.5);
    let normIdx = 0;
    const hCountUsed = { spring: 0, apothecary: 0, furnace: 0, bell: 0 };

    const quota = getHiddenRoomQuota();
    const rooms = nodes.map((n) => {
      const rType = typeById[n.id];
      let rName = '古院';
      if (rType === 'spawn') rName = spawnNames[mountainIdx % spawnNames.length];
      else if (rType === 'boss') rName = (mt.bossNames && mt.bossNames[floorNum - 1]) ? mt.bossNames[floorNum - 1] : `${mt.name}大殿`;
      else if (rType === 'normal') rName = shuffledNormals[(normIdx++) % shuffledNormals.length];
      else {
        const arr = harmlessMeta[rType] || ['歇脚亭'];
        rName = arr[(hCountUsed[rType]++) % arr.length];
      }
      const [w,h]=rType==='boss'?[960,680]:rType==='normal'?[760,520]:[580,420];
      const cx = n.gx * CELL_X, cy = n.gy * CELL_Y;
      const isCombat = (rType === 'normal' || rType === 'boss');
      const r = {
        id: n.id, gx: n.gx, gy: n.gy, type: rType, name: rName, layout:(n.id+courtyardSeed)%4,
        x: cx - w / 2, y: cy - h / 2, w, h, cx, cy,
        visited: rType === 'spawn', peeked: rType === 'spawn',
        fogAlpha: rType === 'spawn' ? 0 : 1,
        cleared: !isCombat,
        state: isCombat ? 'stealth' : 'safe',
        totalQuota: isCombat ? quota : 0, remainingToSpawn: 0, spawnTimer: 0,
        minibossSpawned: false, bossSpawned: false, used: false, stairsOpen: false,
        chests: null, chestPicked: false, winningChestIdx: -1, obstacles: []
      };
      r.obstacles = buildRoomObstacles(r, mountainIdx);
      buildRoomNavGrid(r);
      return r;
    });

    const corridors = edges.map(([aId, bId], idx) => {
      const a = rooms[aId], b = rooms[bId];
      if (a.gy === b.gy) {
        const left = a.cx < b.cx ? a : b, right = a.cx < b.cx ? b : a;
        return { id: idx, aId, bId, dir: 'h', x: left.x + left.w - 6, y: a.cy - CORR_W / 2, w: (right.x + 6) - (left.x + left.w - 6), h: CORR_W };
      } else {
        const top = a.cy < b.cy ? a : b, bot = a.cy < b.cy ? b : a;
        return { id: idx, aId, bId, dir: 'v', x: a.cx - CORR_W / 2, y: top.y + top.h - 6, w: CORR_W, h: (bot.y + 6) - (top.y + top.h - 6) };
      }
    });

    // BFS from Room 0 (spawn) to establish each room's upstream entrance (parentId)
    rooms.forEach(r => { r.parentId = -1; });
    const bfsQ = [0], seen = new Set([0]);
    while (bfsQ.length > 0) {
      const u = bfsQ.shift();
      for (const c of corridors) {
        const v = c.aId === u ? c.bId : (c.bId === u ? c.aId : -1);
        if (v >= 0 && !seen.has(v)) { seen.add(v); rooms[v].parentId = u; bfsQ.push(v); }
      }
    }

    dungeon = { trip:++floorSerial, mountainIdx, floorNum, rooms, corridors, currentRoomId: 0, lockedRoomId: null, bossDefeated: false, stageCompleted: false };
    const candidates = rooms.filter(r => r.type === 'normal');
    if (candidates.length && Math.random() < 0.5) candidates[Math.floor(Math.random() * candidates.length)].hasGeneral = true;
    enemies = []; spawnTelegraphs = []; bullets = []; enemyBullets = [];
    drops = []; particles = []; floatTexts = []; vfx = []; afterimages = [];
    if(player) { player.windNext=0; player.activeCut=null; player.weaponSwingAnim=0; }
    clearMoves(true);
    for(const ally of allies.values())if(ally)ally.activeCut=null;
    statusNote=null;hitPauseUntil=0;

    for (const room of rooms) {
      if (room.type === 'normal' || room.type === 'boss') populateInitialStealthEnemies(room);
    }
    const spawnRoom = rooms[0];
    player.x = spawnRoom.cx; player.y = spawnRoom.cy;
    camera.x = player.x; camera.y = player.y; resetCourtyardCamera();
  }

  function serializeDungeonPayload() {
    if (!dungeon) return null;
    return {
      trip:dungeon.trip, mountainIdx: dungeon.mountainIdx,
      floorNum: dungeon.floorNum,
      rooms: dungeon.rooms.map(r => ({
        id: r.id, gx: r.gx, gy: r.gy, type: r.type, name: r.name, parentId: r.parentId, layout:r.layout,
        x: r.x, y: r.y, w: r.w, h: r.h, cx: r.cx, cy: r.cy,
        visited: r.visited, peeked: r.peeked, fogAlpha: r.fogAlpha, cleared: r.cleared, state: r.state,
        totalQuota: r.totalQuota, remainingToSpawn: r.remainingToSpawn,
        hasGeneral: !!r.hasGeneral, minibossSpawned: r.minibossSpawned, bossSpawned: r.bossSpawned, used: r.used, stairsOpen: r.stairsOpen,
        chests: r.chests ? r.chests.map(ch => ({ x: ch.x, y: ch.y, opened: false, vanished: false })) : null,
        obstacles: (r.obstacles || []).map(o => ({ ...o }))
      })),
      corridors: dungeon.corridors.map(c => ({ ...c })),
      enemies: enemies.map(e => ({
        uid: e.uid, roomId: e.roomId, type: e.type, char: e.char,  x: e.x, y: e.y, r: e.r,
        hp: e.hp, maxHp: e.maxHp, shieldHp: e.shieldHp, maxShieldHp: e.maxShieldHp,
        speed: e.speed, dmg: e.dmg, color: e.color, kb: e.kb,
        facingAngle: e.facingAngle, baseFacing: e.baseFacing || 0, alerted: e.alerted
      }))
    };
  }

  function applySyncedDungeon(payload) {
    if (!payload || !Array.isArray(payload.rooms)) return;
    currentMountainIdx = payload.mountainIdx || 0;
    currentFloor = payload.floorNum || 1;
    const rooms = payload.rooms.map(r => {
      const rm = {
        ...r,
        spawnTimer: 0,
        chestPicked: false,
        winningChestIdx: r.chests ? Math.floor(Math.random() * r.chests.length) : -1,
        obstacles: (r.obstacles || []).map(o => ({ ...o }))
      };
      buildRoomNavGrid(rm);
      return rm;
    });
    const corridors = (payload.corridors || []).map(c => ({ ...c }));
    dungeon = { trip:payload.trip, mountainIdx: currentMountainIdx, floorNum: currentFloor, rooms, corridors, currentRoomId: 0, lockedRoomId: null, bossDefeated: false, stageCompleted: false };
    enemies = (payload.enemies || []).map(e => ({
      ...e, tx: e.x, ty: e.y, vx: 0, vy: 0, hitFlash: 0, alertAnimTimer: 0, heardTimer: 0,
      patrolRoute: null, patrolIdx: 0, investigateX: null, investigateY: null,
      steerDir: 1, patrolX: e.x, patrolY: e.y, patrolWait: 0.5,
      chatText: '', chatTimer: 0, chatCd: 8, freezeTimer: 0,
      specialCd: 1.5, attackCd: 0.8, telegraph: null, dashTimer: 0, dashVx: 0, dashVy: 0, phaseStep: 0, orbitDir: 1
    }));
    spawnTelegraphs = []; bullets = []; enemyBullets = [];
    drops = []; particles = []; floatTexts = []; vfx = []; afterimages = [];
    if(player) { player.windNext=0; player.activeCut=null; player.weaponSwingAnim=0; }
    clearMoves(true);
    for(const ally of allies.values())if(ally)ally.activeCut=null;
    statusNote=null;hitPauseUntil=0;
    const spawnRoom = rooms[0];
    if (spawnRoom && player) {
      player.x = spawnRoom.cx + (isCoopGuest() ? 28 : 0);
      player.y = spawnRoom.cy;
      camera.x = player.x; camera.y = player.y; resetCourtyardCamera();
    }
  }

  function findSafeRoomPoint(room, r = 18, minDistFromPlayer = 0) {
    const pad = 72;
    for (let tries = 0; tries < 24; tries++) {
      const ex = room.x + pad + Math.random() * (room.w - pad * 2);
      const ey = room.y + pad + Math.random() * (room.h - pad * 2);
      if (pointHitsObstacle(ex, ey, r + 6, room)) continue;
      if (minDistFromPlayer > 0 && player && Math.hypot(ex - player.x, ey - player.y) < minDistFromPlayer) continue;
      return { x: ex, y: ey };
    }
    return { x: room.cx, y: room.cy };
  }

  function nudgeClearOfObstacle(room, x, y, r = 18) {
    if (!pointHitsObstacle(x, y, r + 4, room)) return { x, y };
    for (let dist = 28; dist <= 90; dist += 18) {
      for (let a = 0; a < 8; a++) {
        const ang = (Math.PI * 2 * a) / 8;
        const nx = Math.max(room.x + 56, Math.min(room.x + room.w - 56, x + Math.cos(ang) * dist));
        const ny = Math.max(room.y + 56, Math.min(room.y + room.h - 56, y + Math.sin(ang) * dist));
        if (!pointHitsObstacle(nx, ny, r + 4, room)) return { x: nx, y: ny };
      }
    }
    return { x: room.cx, y: room.cy };
  }

  function populateInitialStealthEnemies(room) {
    const cx = room.cx, cy = room.cy;
    const rx = room.w * 0.36, ry = room.h * 0.33;
    if (room.type === 'normal') {
      const count = Math.min(room.totalQuota, getMaxAliveCap());
      room.remainingToSpawn = room.totalQuota - count;
      if (!count) return;
      // One watch post. Additional players add melee patrols, not bowmen.
      const side = room.id % 2 === 0 ? -1 : 1;
      const ap = nudgeClearOfObstacle(room, cx + side * rx * 0.96, cy - ry * 0.94);
      const arch = spawnEnemyInRoom(room, ap.x, ap.y, 'archer', false);
      arch.baseFacing = arch.facingAngle = Math.atan2(cy - ap.y, cx - ap.x);

      // 4 Symmetrical Counter-Marching Soldiers (2 outer vertical lanes + 2 inner vertical lanes)
      const outerX = room.w * 0.28, innerX = room.w * 0.11, pOy = room.h * 0.29;
      const lanes = [
        [nudgeClearOfObstacle(room, cx - outerX, cy - pOy), nudgeClearOfObstacle(room, cx - outerX, cy + pOy), Math.PI * 0.5],
        [nudgeClearOfObstacle(room, cx + outerX, cy + pOy), nudgeClearOfObstacle(room, cx + outerX, cy - pOy), -Math.PI * 0.5],
        [nudgeClearOfObstacle(room, cx - innerX, cy + pOy * 0.88), nudgeClearOfObstacle(room, cx - innerX, cy - pOy * 0.88), -Math.PI * 0.5],
        [nudgeClearOfObstacle(room, cx + innerX, cy - pOy * 0.88), nudgeClearOfObstacle(room, cx + innerX, cy + pOy * 0.88), Math.PI * 0.5]
      ];
      for (const fraction of [0, 0.6, -0.6].slice(0, Math.max(0, count - 5))) {
        const y = cy + pOy * fraction;
        const dx = (fraction > 0 ? -1 : 1) * room.w * 0.22;
        lanes.push([nudgeClearOfObstacle(room, cx - dx, y), nudgeClearOfObstacle(room, cx + dx, y), dx < 0 ? Math.PI : 0]);
      }
      for (const [p0, p1, initAng] of lanes.slice(0, count - 1)) {
        const s = spawnEnemyInRoom(room, p0.x, p0.y, 'soldier', false);
        s.patrolRoute = [p0, p1]; s.patrolIdx = 1; s.patrolX = p1.x; s.patrolY = p1.y; s.patrolWait = 0.25;
        s.facingAngle = initAng;
      }

      return;
    }

    // Boss room symmetrical formation (3 Soldiers + 1 Archer)
    const numSoldiers = 3;
    const numArchers = 1;
    room.remainingToSpawn = Math.max(0, room.totalQuota - (numSoldiers + numArchers));

    const aMid = nudgeClearOfObstacle(room, cx, cy - ry * 0.92);
    const archM = spawnEnemyInRoom(room, aMid.x, aMid.y, 'archer', false);
    archM.facingAngle = Math.atan2(cy - aMid.y, cx - aMid.x); archM.baseFacing = archM.facingAngle;

    const pOx = room.w * 0.14, pOy = room.h * 0.30;
    const routeL = [nudgeClearOfObstacle(room, cx - pOx, cy - pOy), nudgeClearOfObstacle(room, cx - pOx, cy + pOy)];
    const routeR = [nudgeClearOfObstacle(room, cx + pOx, cy + pOy), nudgeClearOfObstacle(room, cx + pOx, cy - pOy)];

    const sL = spawnEnemyInRoom(room, routeL[0].x, routeL[0].y, 'soldier', false);
    sL.patrolRoute = routeL; sL.patrolIdx = 1; sL.patrolX = routeL[1].x; sL.patrolY = routeL[1].y; sL.patrolWait = 0.2;
    sL.facingAngle = Math.PI * 0.5;

    const sR = spawnEnemyInRoom(room, routeR[0].x, routeR[0].y, 'soldier', false);
    sR.patrolRoute = routeR; sR.patrolIdx = 1; sR.patrolX = routeR[1].x; sR.patrolY = routeR[1].y; sR.patrolWait = 0.2;
    sR.facingAngle = -Math.PI * 0.5;

    const hx = room.w * 0.26;
    const routeC = [nudgeClearOfObstacle(room, cx - hx, cy), nudgeClearOfObstacle(room, cx + hx, cy)];
    const sC = spawnEnemyInRoom(room, routeC[0].x, routeC[0].y, 'soldier', false);
    sC.patrolRoute = routeC; sC.patrolIdx = 1; sC.patrolX = routeC[1].x; sC.patrolY = routeC[1].y; sC.patrolWait = 0.3;
    sC.facingAngle = 0;
  }

  function spawnEnemyInRoom(room, ex, ey, type, alerted = true) {
    const mt = MOUNTAINS[currentMountainIdx] || MOUNTAINS[0];
    const effLv = Math.max(mt.minLv || 1, player ? (player.level || 1) : 1);
    const tierSc = getEnemyTierScales(effLv);
    const floorHpMult = currentFloor <= 1 ? 1.0 : (currentFloor === 2 ? 1.28 : 1.58);
    const floorDmgMult = currentFloor <= 1 ? 1.0 : (currentFloor === 2 ? 1.12 : 1.25);
    const hpScale = tierSc.hp * floorHpMult;
    const dmgScale = tierSc.dmg * floorDmgMult;
    const defs = {
      soldier:  { char: '兵', r: 15, hp: 18 * hpScale,  spd: 100, dmg: 7,  color: '#f87171', kb: 0.90 },
      archer:   { char: '弓', r: 15, hp: 14 * hpScale,  spd: 90,  dmg: 9,  color: '#38bdf8', kb: 0.92, specialCd: 2.0 },
      shield:   { char: '盾', r: 18, hp: 22 * hpScale,  spd: 80,  dmg: 10, color: '#60a5fa', kb: 0.28, shieldHp: Math.round(28 * hpScale) },
      miniboss: { char: '将', r: 25, hp: 95 * hpScale,  spd: 100, dmg: 24, color: '#fb923c', kb: 0.20, specialCd: 2.2 },
      boss:     { char: '王', r: 32, hp: 205 * hpScale, spd: 100, dmg: 32, color: '#f5c451', kb: 0.12, specialCd: 1.9 },
      demon:    { char: '魔', r: 35, hp: 280 * hpScale, spd: 100, dmg: 40, color: '#f43f5e', kb: 0.08, specialCd: 1.6 }
    };
    const d = defs[type] || defs.soldier;
    const pCnt = getCoopPlayerCount();
    const bossScales = [1.0, 1.8, 2.6, 3.4];
    const coopBossMult = (type === 'miniboss' || type === 'boss' || type === 'demon') ? bossScales[Math.min(3, pCnt - 1)] : 1;
    const finalHp = Math.round(Math.round(d.hp * coopBossMult * (['miniboss','boss','demon'].includes(type) ? 1.15 : 1.10)) * (['miniboss','boss','demon'].includes(type)?1.25:1.15));
    const finalDmg = Math.max(1, Math.round(d.dmg * dmgScale));

    const e = {
      uid: nextEnemyUid++, roomId: room.id, type, char: d.char, x: ex, y: ey, vx: 0, vy: 0, r: d.r,
      hp: finalHp, maxHp: finalHp, shieldHp: d.shieldHp || 0, maxShieldHp: d.shieldHp || 0,
      speed: d.spd, dmg: finalDmg, color: d.color, kb: d.kb,
      facingAngle: Math.random() * Math.PI * 2, baseFacing: 0, alerted, alertAnimTimer: 0, heardTimer: 0,
      patrolRoute: null, patrolIdx: 0, investigateX: null, investigateY: null,
      steerDir: Math.random() < 0.5 ? 1 : -1, stuckTimer: 0,
      patrolX: room.x + 68 + Math.random() * (room.w - 136), patrolY: room.y + 68 + Math.random() * (room.h - 136),
      patrolWait: 0.4 + Math.random() * 1.4, chatText: '', chatTimer: 0, chatCd: 4 + Math.random() * 6,
      hitFlash: 0, freezeTimer: 0, spawnGrace: 1.0,
      specialCd: d.specialCd || (0.8 + Math.random() * 0.4), attackCd: 0.5 + Math.random() * 0.4,
      telegraph: null, dashTimer: 0, dashVx: 0, dashVy: 0, phaseStep: 0, orbitDir: Math.random() < 0.5 ? 1 : -1
    };
    if(type==='boss'||type==='demon')e.color=lord(type).color;
    enemies.push(e);
    if (alerted) vfx.push({ type: 'ring', x: ex, y: ey, r: 6, maxR: d.r * 2.0, color: d.color, life: 0.28, maxLife: 0.28, lineW: 2.2 });
    return e;
  }

  function teleportPlayerIntoRoom(room, silent = false) {
    if (!room || !player) return;
    const pad = player.r + 18;
    const inside = (player.x >= room.x + pad && player.x <= room.x + room.w - pad && player.y >= room.y + pad && player.y <= room.y + room.h - pad);
    if(inside)return;
    if(player.x>=room.x&&player.x<=room.x+room.w&&player.y>=room.y&&player.y<=room.y+room.h){
      player.x=Math.max(room.x+player.r,Math.min(room.x+room.w-player.r,player.x));
      player.y=Math.max(room.y+player.r,Math.min(room.y+room.h-player.r,player.y));
      dungeon.currentRoomId=room.id;return;
    }
    let tx = room.cx, ty = room.cy;
    const entryCorr = dungeon && dungeon.corridors.find(c => (c.aId === room.id && c.bId === room.parentId) || (c.bId === room.id && c.aId === room.parentId));
    if (entryCorr) {
      if (entryCorr.dir === 'h') {
        tx = (entryCorr.x + entryCorr.w * 0.5 < room.cx) ? (room.x + pad + 26) : (room.x + room.w - pad - 26);
        ty = room.cy;
      } else {
        tx = room.cx;
        ty = (entryCorr.y + entryCorr.h * 0.5 < room.cy) ? (room.y + pad + 26) : (room.y + room.h - pad - 26);
      }
    }
    const safePt = nudgeClearOfObstacle(room, tx, ty, player.r + 2);
    player.x = safePt.x; player.y = safePt.y;
    dungeon.currentRoomId = room.id;
    room.visited = true; room.peeked = true; room.fogAlpha = 0;
    if (!silent) {
      vfx.push({ type: 'ring', x: player.x, y: player.y, r: 10, maxR: 72, color: '#fbbf24', life: 0.42, maxLife: 0.42, lineW: 3.5 });
      showStatus('封门集结 · 传送入阵！');
      showBanner('队友触发封门 · 已传送入阵并肩作战！', 1.7);
    }
    sendPlayerStateNow();
  }

  function alertRoom(room) {
    if (!room || room.state !== 'stealth') return;
    room.state = 'combat'; room.spawnTimer = 1.1; dungeon.lockedRoomId = room.id;
    teleportPlayerIntoRoom(room, true);
    const pad = player.r;
    player.x = Math.max(room.x + pad, Math.min(room.x + room.w - pad, player.x));
    player.y = Math.max(room.y + pad, Math.min(room.y + room.h - pad, player.y));
    SFX.alert(); SFX.doorSeal(); addShake(7);
    showBanner(`！被发现了 · 封门迎战`, 1.4);
    for (const e of enemies) {
      if (e.roomId === room.id) {
        e.alerted = true; e.alertAnimTimer = 1.05; e.chatTimer = 0; e.chatText = '';
        vfx.push({ type: 'ring', x: e.x, y: e.y, r: 10, maxR: 52, color: '#b91c1c', life: 0.35, maxLife: 0.35, lineW: 3 });
      }
    }
    if (isCoopHost()) {
      coopSend({ type: 'room_alert', roomId: room.id });
      broadcastWorldSync();
    }
    updateHUD();
  }

  function getRoomEnemiesCount(roomId) {
    let c = 0;
    for (const e of enemies) if (e.roomId === roomId && e.hp > 0) c++;
    for (const st of spawnTelegraphs) if (st.roomId === roomId) c++;
    return c;
  }

  function spawnReinforcementBurst(room) {
    const canSpawn = Math.min(getMaxAliveCap() - getRoomEnemiesCount(room.id), room.remainingToSpawn, 3);
    if (canSpawn <= 0) return;
    // Strictly enforce room-wide alive + pending caps: MAX 2 Shields, MAX 3 Archers in any room!
    let curShields = enemies.filter(e => e.roomId === room.id && e.hp > 0 && e.type === 'shield').length
      + spawnTelegraphs.filter(t => t.roomId === room.id && t.type === 'shield').length;
    let curArchers = enemies.filter(e => e.roomId === room.id && e.hp > 0 && e.type === 'archer').length
      + spawnTelegraphs.filter(t => t.roomId === room.id && t.type === 'archer').length;
    for (let i = 0; i < canSpawn; i++) {
      const type = reinforcementType(Math.random(), curShields, curArchers);
      if (type === 'shield') curShields++;
      if (type === 'archer') curArchers++;
      const pt = findSafeRoomPoint(room, 18, 130);
      spawnTelegraphs.push({ roomId: room.id, x: pt.x, y: pt.y, type, life: 0.72, maxLife: 0.72 });
      room.remainingToSpawn--;
    }
  }

  // --- Corridor Locking Rules, Smooth Obstacle Push-Out & Visibility ---
  function isCorridorUnlockedByClear(c) {
    if (!dungeon) return true;
    const a = dungeon.rooms[c.aId], b = dungeon.rooms[c.bId];
    if (!a || !b) return false;
    // Uncleared normal rooms ONLY leave their upstream entrance open; exits to other rooms stay closed until cleared!
    if (a.type === 'normal' && !a.cleared && a.parentId !== b.id) return false;
    if (b.type === 'normal' && !b.cleared && b.parentId !== a.id) return false;
    return true;
  }
  function isCorridorPassable(c) {
    if (!isCorridorUnlockedByClear(c)) return false;
    if (dungeon.lockedRoomId !== null && (c.aId === dungeon.lockedRoomId || c.bId === dungeon.lockedRoomId)) return false;
    return true;
  }

  function isPointInDungeonGeometry(x, y, radius, onlyRoomId = null) {
    if (!dungeon) return true;
    if (onlyRoomId !== null) {
      const r = dungeon.rooms[onlyRoomId];
      return x >= r.x + radius && x <= r.x + r.w - radius && y >= r.y + radius && y <= r.y + r.h - radius;
    }
    if (dungeon.lockedRoomId !== null) {
      const r = dungeon.rooms[dungeon.lockedRoomId];
      return x >= r.x + radius && x <= r.x + r.w - radius && y >= r.y + radius && y <= r.y + r.h - radius;
    }
    for (const r of dungeon.rooms) {
      if (x >= r.x + radius && x <= r.x + r.w - radius && y >= r.y + radius && y <= r.y + r.h - radius) return true;
    }
    for (const c of dungeon.corridors) {
      if (!isCorridorPassable(c)) continue;
      if (c.dir === 'h') { if (x >= c.x - 18 && x <= c.x + c.w + 18 && y >= c.y + radius && y <= c.y + c.h - radius) return true; }
      else { if (x >= c.x + radius && x <= c.x + c.w - radius && y >= c.y - 18 && y <= c.y + c.h + 18) return true; }
    }
    return false;
  }

  function isPointWalkable(x, y, radius, onlyRoomId = null) {
    if (!isPointInDungeonGeometry(x, y, radius, onlyRoomId)) return false;
    const rm = onlyRoomId !== null ? dungeon.rooms[onlyRoomId] : findRoomContaining(x, y);
    if (rm && pointHitsObstacle(x, y, radius, rm)) return false;
    return true;
  }

  // Smooth push-out collision resolution so player & enemies NEVER get stuck on circular pillars/lanterns/screens!
  function resolveRoomObstacles(ent, room) {
    if (!room || !room.obstacles || room.obstacles.length === 0) return;
    for (let pass = 0; pass < 2; pass++) {
      for (const o of room.obstacles) {
        if (o.passable) continue;
        if (o.shape === 'circle') {
          const dx = ent.x - o.x, dy = ent.y - o.y;
          const minD = o.r + ent.r + 0.5;
          const d2 = dx * dx + dy * dy;
          if (d2 < minD * minD) {
            const dist = Math.sqrt(d2);
            if (dist < 0.001) { ent.x = o.x + minD; }
            else { ent.x = o.x + (dx / dist) * minD; ent.y = o.y + (dy / dist) * minD; }
          }
        } else {
          const pad = ent.r + 0.5;
          const cx = Math.max(o.x, Math.min(ent.x, o.x + o.w));
          const cy = Math.max(o.y, Math.min(ent.y, o.y + o.h));
          const dx = ent.x - cx, dy = ent.y - cy;
          const d2 = dx * dx + dy * dy;
          if (d2 < 0.0001) {
            // Center inside rect -> push out along nearest edge
            const dl = Math.abs(ent.x - o.x), dr = Math.abs(o.x + o.w - ent.x);
            const dt = Math.abs(ent.y - o.y), db = Math.abs(o.y + o.h - ent.y);
            const m = Math.min(dl, dr, dt, db);
            if (m === dl) ent.x = o.x - pad;
            else if (m === dr) ent.x = o.x + o.w + pad;
            else if (m === dt) ent.y = o.y - pad;
            else ent.y = o.y + o.h + pad;
          } else if (d2 < pad * pad) {
            const dist = Math.sqrt(d2);
            ent.x = cx + (dx / dist) * pad;
            ent.y = cy + (dy / dist) * pad;
          }
        }
      }
    }
  }

  // Split fast steps and project inward motion onto the contact tangent.
  // Intentional teleports/dashes use clampDashToWalkable, not this path.
  function separateFighters(ent, ox, oy, roomId) {
    const local = ent === player;
    const contacts = local ? enemies : [player];
    for (let pass=0; pass<3; pass++) {
      let moved=false;
      for (const other of contacts) {
        if (!other || other.hp <= 0 || other.downed || other === ent) continue;
        const dx=ent.x-other.x, dy=ent.y-other.y, min=ent.r+other.r;
        if (dx*dx+dy*dy >= min*min-0.001) continue;
        const len=Math.hypot(dx,dy), nx=len ? dx/len : 1, ny=len ? dy/len : 0;
        const x=other.x+nx*min, y=other.y+ny*min;
        if (isPointWalkable(x,y,ent.r,roomId)) { ent.x=x; ent.y=y; }
        else { ent.x=ox; ent.y=oy; }
        moved=true;
      }
      if (!moved) return;
    }
    // A tight group or a wall can block the projected position.
    const blocked = (x,y) => contacts.some(o => o && o.hp>0 && !o.downed &&
      (x-o.x)**2+(y-o.y)**2 < (ent.r+o.r)**2-0.001);
    if (blocked(ent.x,ent.y) && !blocked(ox,oy)) { ent.x=ox; ent.y=oy; }
  }
  function moveEntityWalkable(ent, dx, dy, onlyRoomId = null) {
    const steps=Math.max(1, Math.ceil(Math.hypot(dx,dy)/8));
    for(let i=0;i<steps;i++) moveStep(ent, dx/steps, dy/steps, onlyRoomId);
  }
  function moveStep(ent, dx, dy, onlyRoomId) {
    const ox=ent.x, oy=ent.y;
    if (isPointInDungeonGeometry(ent.x + dx, ent.y, ent.r, onlyRoomId)) ent.x += dx;
    if (isPointInDungeonGeometry(ent.x, ent.y + dy, ent.r, onlyRoomId)) ent.y += dy;
    const rm = onlyRoomId !== null ? dungeon.rooms[onlyRoomId] : findRoomContaining(ent.x, ent.y);
    if (rm) {
      resolveRoomObstacles(ent, rm);
      // Keep inside room bounds if locked or restricted to onlyRoomId
      if (onlyRoomId !== null || dungeon.lockedRoomId === rm.id) {
        ent.x = Math.max(rm.x + ent.r, Math.min(rm.x + rm.w - ent.r, ent.x));
        ent.y = Math.max(rm.y + ent.r, Math.min(rm.y + rm.h - ent.r, ent.y));
      }
    }
    separateFighters(ent,ox,oy,onlyRoomId);
  }

  function clampDashToWalkable(ox, oy, tx, ty, radius, onlyRoomId = null) {
    let lx = ox, ly = oy;
    for (let i = 1; i <= 16; i++) {
      const cx = ox + (tx - ox) * (i / 16), cy = oy + (ty - oy) * (i / 16);
      if (isPointWalkable(cx, cy, radius, onlyRoomId)) { lx = cx; ly = cy; } else break;
    }
    const tmp = { x: lx, y: ly, r: radius };
    const rm = onlyRoomId !== null ? dungeon.rooms[onlyRoomId] : findRoomContaining(lx, ly);
    if (rm) resolveRoomObstacles(tmp, rm);
    return { x: tmp.x, y: tmp.y };
  }

  function hasClearMoveLine(x1, y1, x2, y2, pad, room) {
    if (!room || !room.obstacles || room.obstacles.length === 0) return true;
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const steps = Math.max(3, Math.min(18, Math.ceil(dist / 22)));
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      if (pointHitsObstacle(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, pad, room)) return false;
    }
    return true;
  }

  // Upgraded Grid BFS Pathfinding: smoothly routes monsters around screens/pillars without stalling
  function computeGridPathAngle(e, targetX, targetY, room) {
    const baseAng = Math.atan2(targetY - e.y, targetX - e.x);
    if (!room) return baseAng;
    const pad = Math.min(20, Math.max(12, (e.r || 16) * 0.78));
    if (hasClearMoveLine(e.x, e.y, targetX, targetY, pad, room)) {
      e._pathAng = baseAng;
      e._pathTimer = 0.08;
      return baseAng;
    }
    if ((e._pathTimer || 0) > 0 && typeof e._pathAng === 'number') {
      return e._pathAng;
    }
    if (!room.navGrid) buildRoomNavGrid(room);
    const ng = room.navGrid;
    const { cell, cols, rows, blocked } = ng;
    const clampG = (v, lim) => Math.max(0, Math.min(lim - 1, v));
    let sx = clampG(Math.floor((e.x - room.x) / cell), cols);
    let sy = clampG(Math.floor((e.y - room.y) / cell), rows);
    let tx = clampG(Math.floor((targetX - room.x) / cell), cols);
    let ty = clampG(Math.floor((targetY - room.y) / cell), rows);
    const findNearestOpen = (gx, gy) => {
      if (!blocked[gy * cols + gx]) return [gx, gy];
      for (let rad = 1; rad <= 3; rad++) {
        for (let dy = -rad; dy <= rad; dy++) {
          for (let dx = -rad; dx <= rad; dx++) {
            const nx = gx + dx, ny = gy + dy;
            if (nx >= 0 && nx < cols && ny >= 0 && ny < rows && !blocked[ny * cols + nx]) return [nx, ny];
          }
        }
      }
      return [gx, gy];
    };
    [sx, sy] = findNearestOpen(sx, sy);
    [tx, ty] = findNearestOpen(tx, ty);
    const sIdx = sy * cols + sx, tIdx = ty * cols + tx;
    if (sIdx === tIdx) { e._pathAng = baseAng; e._pathTimer = 0.14; return baseAng; }

    // Reverse BFS from target -> start so the first neighbor of start gives the shortest path!
    const total = cols * rows;
    const parent = new Int32Array(total).fill(-1);
    const queue = new Int32Array(total);
    let head = 0, tail = 0;
    queue[tail++] = tIdx;
    parent[tIdx] = tIdx;
    const dirs8 = [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
    let found = false;
    while (head < tail) {
      const cur = queue[head++];
      if (cur === sIdx) { found = true; break; }
      const cx = cur % cols, cy = (cur / cols) | 0;
      for (let d = 0; d < 8; d++) {
        const nx = cx + dirs8[d][0], ny = cy + dirs8[d][1];
        if (nx < 0 || nx >= cols || ny < 0 || ny >= rows) continue;
        const nIdx = ny * cols + nx;
        if (parent[nIdx] !== -1 || blocked[nIdx]) continue;
        // Prevent corner clipping on diagonal steps
        if (d >= 4 && (blocked[cy * cols + nx] || blocked[ny * cols + cx])) continue;
        parent[nIdx] = cur;
        queue[tail++] = nIdx;
      }
    }
    let chosenAng = baseAng;
    if (found) {
      // Advance 2 steps along path for smoother turns
      let stepIdx = parent[sIdx];
      if (stepIdx !== tIdx && parent[stepIdx] !== -1) stepIdx = parent[stepIdx];
      const wx = room.x + ((stepIdx % cols) + 0.5) * cell;
      const wy = room.y + (((stepIdx / cols) | 0) + 0.5) * cell;
      chosenAng = Math.atan2(wy - e.y, wx - e.x);
    } else {
      chosenAng = computeSteeredAngle(e, targetX, targetY, room);
    }
    e._pathAng = chosenAng;
    e._pathTimer = 0.18;
    return chosenAng;
  }

  function computeSteeredAngle(e, targetX, targetY, room) {
    const baseAng = Math.atan2(targetY - e.y, targetX - e.x);
    const probeD = e.r + 24;
    const isBlocked = (ang) => {
      const px = e.x + Math.cos(ang) * probeD, py = e.y + Math.sin(ang) * probeD;
      if (px < room.x + e.r + 6 || px > room.x + room.w - e.r - 6 || py < room.y + e.r + 6 || py > room.y + room.h - e.r - 6) return true;
      return pointHitsObstacle(px, py, e.r + 3, room);
    };
    if (!isBlocked(baseAng)) return baseAng;
    const s = e.steerDir || 1;
    const offsets = [0.55 * s, 1.05 * s, 1.55 * s, -0.55 * s, -1.05 * s, -1.55 * s, 2.2 * s, -2.2 * s];
    for (const off of offsets) {
      if (!isBlocked(baseAng + off)) return baseAng + off;
    }
    return baseAng + Math.PI;
  }

  function findRoomContaining(x, y) {
    if (!dungeon) return null;
    for (const r of dungeon.rooms) if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return r;
    return null;
  }

  function getDungeonVisibilitySets() {
    const curId = dungeon ? dungeon.currentRoomId : -1;
    const litRoomIds = new Set();
    const adjRoomIds = new Set();
    const visCorrIds = new Set();
    if (!dungeon || curId < 0) return { curId, litRoomIds, adjRoomIds, visCorrIds };
    for (const r of dungeon.rooms) {
      if (r.visited || r.id === curId) litRoomIds.add(r.id);
    }
    for (const c of dungeon.corridors) {

      const aLit = litRoomIds.has(c.aId), bLit = litRoomIds.has(c.bId);
      if (aLit || bLit) {
        visCorrIds.add(c.id);
        if (!aLit) adjRoomIds.add(c.aId);
        if (!bLit) adjRoomIds.add(c.bId);
      }
    }
    return { curId, litRoomIds, adjRoomIds, visCorrIds };
  }
  function spawnAfterimage(x, y, r, char, color, strokeColor, life = 0.30) {
    afterimages.push({ x, y, r, char, color, strokeColor, life, maxLife: life });
  }

  // --- Helpers ---
  function dist2(ax, ay, bx, by) { const dx = ax - bx, dy = ay - by; return dx * dx + dy * dy; }
  function normalizeAngle(a) { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; }
  function findNearestEnemy(x, y, maxRange = Infinity) {
    let best = null, bestD = maxRange * maxRange;
    for (const e of enemies) {
      if (e.hp <= 0) continue;
      if (dungeon && dungeon.lockedRoomId !== null && e.roomId !== dungeon.lockedRoomId) continue;
      const d = dist2(x, y, e.x, e.y);
      if (d < bestD) { bestD = d; best = e; }
    }
    return best;
  }
  function addParticles(x, y, color, count = 8, speed = 130, opts = {}) {
    const n=Math.max(1,Math.round(count*effectDensity()));
    for (let i = 0; i < n; i++) {
      const a = opts.angle !== undefined ? (opts.angle + (Math.random() - 0.5) * (opts.spread || 1.4)) : (Math.random() * Math.PI * 2);
      const s = speed * (0.35 + Math.random() * 0.85);
      particles.push({
        x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s,
        size: opts.kind==='shard'?2+Math.random()*2:1.4+Math.random()*2.4,
        color,
        kind: opts.kind || (Math.random()<.55?'spark':'ink'),
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 9,
        life: (opts.life || 0.38) + Math.random() * 0.24,
        maxLife: (opts.life || 0.38) + 0.24
      });
    }
  }
  let hitPauseUntil=0,visualHold=0;
  function strikeFeedback(target,source,crit) {
    const angle=Math.atan2(target.y-(source.y??target.y),target.x-(source.x??target.x));
    const x=target.x-target.r*.52*Math.cos(angle),y=target.y-target.r*.52*Math.sin(angle);
    addParticles(x,y,'#281c20',crit?6:3,115,{kind:'ink',angle,spread:2,life:.09});
    addParticles(x,y,crit?'#ffd260':'#fff6dd',crit?10:5,245,{kind:'spark',angle,spread:3.8,life:.08});
    const now=performance.now();
    if(isCoopLive()&&source===player&&now>visualHold+120)visualHold=now+(crit?46:32);
    if(!isCoopLive()&&state==='playing'&&now>hitPauseUntil+110)hitPauseUntil=now+(source.classId==='lancer'?(crit?28:12):(crit?48:34));
  }
  let statusNote=null;
  function showStatus(text){
    statusNote={text,until:performance.now()+1650};
  }
  function addFloatText(x,y,text,color,size=16){
    const label=String(text);
    const value=label.match(/[+-]?\d+/);
    if(!value||label.includes('%')){
      addParticles(x,y,color,6,128,{kind:'shard',life:.12});
      return;
    }
    if(settings.floatText==='off')return;
    const crit=label.startsWith('暴'), shield=label.includes('盾');
    const tint=crit?'#ffce54':shield?'#8eeaff':label.includes('+')?'#8bf4a4':label.startsWith('-')?'#ff8172':'#fff4dc';
    floatTexts.push({x:x+(Math.random()-.5)*14,y:y-12,vy:-46,text:value[0],color:tint,
      size:crit?22:size,crit,life:.59,maxLife:.59});
  }
  function drawHostileShot(b){
    const arrow=b.char==='矢', fire=b.char==='煞';
    ctx.save();ctx.translate(b.x,b.y);ctx.rotate(Math.atan2(b.vy,b.vx));ctx.scale(b.r/8,b.r/8);
    function shape(c,points){
      ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(...points[0]);
      for(const p of points.slice(1))ctx.lineTo(...p);
      ctx.closePath();ctx.fill();
    }
    const tail=ctx.createLinearGradient(-35,0,3,0);
    tail.addColorStop(0,'#620b0b00');tail.addColorStop(1,fire?'#ff4728':'#ffc56c');
    shape(tail,[[-37,-1],[0,-6],[0,6]]);
    if(arrow){
      shape('#311d19',[[-22,-5],[-12,-2],[0,-2],[-3,-8],[14,0],[-3,8],[0,2],[-12,2],[-22,5],[-18,0]]);
      shape('#ff7250',[[-1,-5],[11,0],[-1,5],[2,0]]);
      shape('#fffad6',[[-16,-1],[2,-1],[10,0],[-16,1]]);
    }else if(fire){
      const flick=3*Math.sin(elapsedTime*31);
      shape('#311225',[[-23,-6],[2,-9],[11,0],[5,7],[-19,10],[-11,2],[-24+flick,0],[-8,-3]]);
      shape('#ff4524',[[-14,-4],[2,-7],[9,0],[0,6],[-12,7],[-4,1]]);
      shape('#fff8a2',[[-6,0],[2,-4],[7,0],[0,4]]);
    }else{
      shape('#231826',[[12,0],[3,8],[-10,9],[-3,1],[-13,-6],[1,-6]]);
      shape('#ff631f',[[10,0],[-6,7],[0,0],[-8,-4],[1,-4]]);
      shape('#fff6c4',[[10,0],[-4,5],[0,0]]);
    }
    ctx.restore();
  }
  function addShake(amount) { if (settings.shake !== 'off') camera.shake = Math.max(camera.shake, amount); }
  function showBanner(text, dur = 1.6) { waveBanner.textContent = text; waveBanner.classList.add('show'); bannerTimer = dur; }

  // --- Warrior Battle Fury (战意沸腾) Helper ---

  function dealDamage(enemy, rawDmg, kbX = 0, kbY = 0, allowCrit = true, tagColor = null, byAlly = false, srcX = null, srcY = null, opts = null) {
    if (enemy.hp <= 0) return false;
    const firstAlly = allies.values().next().value || null;
    const atk = (byAlly && firstAlly) ? firstAlly : player;
    if (!enemy.alerted && dungeon) {
      const rm = dungeon.rooms[enemy.roomId];
      if (rm && rm.state === 'stealth') alertRoom(rm);
    }

    let dmg = rawDmg * (atk.dmgMult||1) * getWeaponDmgScale(atk);
    let isCrit = false;
    const effCritChance = Math.min(0.98, (atk.critChance || 0) + (opts && opts.bonusCritChance ? opts.bonusCritChance : 0));
const passive=byAlly?{m:1,bonus:0}:masteryHit(enemy,srcX,srcY,opts);dmg=dmg*passive.m+passive.bonus;
    const effCritMult = (atk.critMult || 1.5) + (opts && opts.bonusCritMult ? opts.bonusCritMult : 0);
    if (allowCrit && (passive.crit||(opts && opts.forceCrit) || Math.random() < effCritChance)) { dmg *= effCritMult; isCrit = true; }
    dmg = Math.max(1, Math.round(dmg));
    if(enemy.dummy)return hitWood(enemy,dmg,isCrit,opts);

    // Co-op Guest: forward authoritative damage to Host while rendering crisp instant local feedback
    if (isCoopGuest() && !byAlly) {
      enemy.hitFlash = 0.10;
      strikeFeedback(enemy,atk,isCrit);
      addFloatText(enemy.x, enemy.y - enemy.r * 0.5, isCrit ? `暴${dmg}` : `${dmg}`, isCrit ? '#b45309' : (tagColor || '#161310'), isCrit ? 19 : 15);
      SFX.hit();
      coopSend({ type: 'ally_hit', uid: enemy.uid, art:opts?.art, dmg, kbX, kbY, isCrit, tagColor: tagColor || '#161310', srcX: srcX !== null ? srcX : atk.x, srcY: srcY !== null ? srcY : atk.y, ignoreShield: !!(opts && opts.ignoreShield) });
      return false;
    }

    // Shield Soldier frontal shield interception (skipped when opts.ignoreShield is true!)
    if (!(opts && opts.ignoreShield) && enemy.type === 'shield' && enemy.shieldHp > 0) {
      const ax = srcX !== null ? srcX : atk.x, ay = srcY !== null ? srcY : atk.y;
      const diff = Math.abs(normalizeAngle(Math.atan2(ay - enemy.y, ax - enemy.x) - enemy.facingAngle));
      if (diff <= 1.18) {
        enemy.shieldHp -= dmg; enemy.hitFlash = 0.10;
        enemy.vx += kbX * 0.14; enemy.vy += kbY * 0.14;
        addParticles(enemy.x + Math.cos(enemy.facingAngle) * enemy.r, enemy.y + Math.sin(enemy.facingAngle) * enemy.r, '#0284c7', 7, 165);
        if (enemy.shieldHp <= 0) {
          enemy.shieldHp = 0; enemy.freezeTimer = Math.max(enemy.freezeTimer, 1.1);
          SFX.shieldBreak(); addShake(5);
          addFloatText(enemy.x, enemy.y - enemy.r - 10, '破盾!', '#b91c1c', 19);
          vfx.push({ type: 'ring', x: enemy.x, y: enemy.y, r: 10, maxR: 62, color: '#0284c7', life: 0.3, maxLife: 0.3, lineW: 3.5 });
        } else {
          SFX.shieldClang(); addFloatText(enemy.x, enemy.y - enemy.r - 6, `盾-${dmg}`, '#0369a1', 15);
        }
        return false;
      }
    }

    const kbMul = major(enemy)?0:(atk.knockbackMult||1);
    enemy.hp -= dmg; enemy.hitFlash = 0.11;
    strikeFeedback(enemy,atk,isCrit);
    enemy.vx += kbX * enemy.kb * kbMul; enemy.vy += kbY * enemy.kb * kbMul;
    addFloatText(enemy.x, enemy.y - enemy.r * 0.5, isCrit ? `暴${dmg}` : `${dmg}`, isCrit ? '#b45309' : (tagColor || '#161310'), isCrit ? 19 : 15);

    if (enemy.hp <= 0) {
if(!byAlly)finishReward(opts?.art);
      if (enemy.type === 'boss' || enemy.type === 'demon') startBossExecution(enemy, byAlly);
      else onEnemyDeath(enemy);
      return true;
    }
    SFX.hit();
    return false;
  }

  function applyAllyHitFromGuest(msg,sender) {
    if (!isCoopHost() || !msg) return;
    const enemy = enemies.find(e => e.uid === msg.uid && e.hp > 0);
    if (!enemy) return;
    if (!enemy.alerted && dungeon) {
      const rm = dungeon.rooms[enemy.roomId];
      if (rm && rm.state === 'stealth') alertRoom(rm);
    }
    const dmg = Math.max(1, Math.round(msg.dmg || 1));
    if (enemy.type === 'shield' && enemy.shieldHp > 0) {
      const diff = Math.abs(normalizeAngle(Math.atan2((msg.srcY || 0) - enemy.y, (msg.srcX || 0) - enemy.x) - enemy.facingAngle));
      if (diff <= 1.18) {
        enemy.shieldHp -= dmg; enemy.hitFlash = 0.10;
        if (enemy.shieldHp <= 0) { enemy.shieldHp = 0; enemy.freezeTimer = Math.max(enemy.freezeTimer, 1.1); SFX.shieldBreak(); addFloatText(enemy.x, enemy.y - enemy.r - 10, '破盾!', '#b91c1c', 18); }
        else { SFX.shieldClang(); addFloatText(enemy.x, enemy.y - enemy.r - 6, `盾-${dmg}`, '#0369a1', 15); }
        return;
      }
    }
    enemy.hp -= dmg; enemy.hitFlash = 0.11;
    strikeFeedback(enemy,{x:msg.srcX,y:msg.srcY},msg.isCrit);
    enemy.vx += (msg.kbX || 0) * enemy.kb; enemy.vy += (msg.kbY || 0) * enemy.kb;
    addFloatText(enemy.x, enemy.y - enemy.r * 0.5, msg.isCrit ? `暴${dmg}` : `${dmg}`, msg.isCrit ? '#b45309' : (msg.tagColor || '#38bdf8'), msg.isCrit ? 18 : 14);
    if (enemy.hp <= 0) {
if(sender&&[32,33].includes(msg.art))coopSendTo(sender,{type:'finisher',id:msg.art});
      if (enemy.type === 'boss' || enemy.type === 'demon') onEnemyDeath(enemy, false);
      else onEnemyDeath(enemy, false);
    }
  }

  // --- Safe Boss Spawn Point (NEVER overlap any player!) ---
  function findSafeBossSpawnPoint(room, bossR = 34) {
    const players = [];
    if (player && !player.downed) players.push(player);
    if (typeof allies !== 'undefined' && allies instanceof Map) {
      for (const a of allies.values()) if (a && !a.downed) players.push(a);
    } else if (typeof ally !== 'undefined' && ally && !ally.downed) {
      players.push(ally);
    }
    const minDist = bossR + 72;
    const isSafe = (x, y) => {
      if (x < room.x + bossR + 28 || x > room.x + room.w - bossR - 28 || y < room.y + bossR + 28 || y > room.y + room.h - bossR - 28) return false;
      if (pointHitsObstacle(x, y, bossR + 8, room)) return false;
      for (const p of players) {
        if (Math.hypot(p.x - x, p.y - y) < minDist) return false;
      }
      return true;
    };
    if (isSafe(room.cx, room.cy)) return { x: room.cx, y: room.cy };
    // Spiral candidate search around room center
    for (const rad of [90, 145, 200, 255]) {
      for (let k = 0; k < 12; k++) {
        const a = (Math.PI * 2 * k) / 12;
        const tx = room.cx + Math.cos(a) * rad, ty = room.cy + Math.sin(a) * rad;
        if (isSafe(tx, ty)) return { x: tx, y: ty };
      }
    }
    // Fallback: farthest valid point from nearest player
    let best = { x: room.cx, y: room.cy }, bestScore = -1;
    for (let i = 0; i < 24; i++) {
      const tx = room.x + bossR + 32 + Math.random() * Math.max(20, room.w - (bossR + 32) * 2);
      const ty = room.y + bossR + 32 + Math.random() * Math.max(20, room.h - (bossR + 32) * 2);
      if (pointHitsObstacle(tx, ty, bossR + 6, room)) continue;
      let nearest = Infinity;
      for (const p of players) nearest = Math.min(nearest, Math.hypot(p.x - tx, p.y - ty));
      if (nearest > bestScore) { bestScore = nearest; best = { x: tx, y: ty }; }
    }
    return best;
  }

  // --- Boss Intro, Execution & Easter Eggs ---
  const impactTiles=new Map();
  function courtBurst(p,t,i,c){
    const pose=Math.min(7,Math.floor(t*8)),variant=i%6;
    const key=currentMountainIdx*48+pose*6+variant;
    let tile=impactTiles.get(key);
    if(!tile){
      tile=document.createElement('canvas');tile.width=tile.height=100;
      const paint=tile.getContext('2d');
      makeImpactTile(paint,{x:50,y:71},pose/7,variant,c);
      impactTiles.set(key,tile);
    }
    ctx.drawImage(tile,Math.round(p.x)-50,Math.round(p.y)-71);
  }
  function makeImpactTile(paint,p,t,i,c){
    const {x,y}=p,{line:L,dot:D,ring:R}=inkBrush(paint,1.7);
    const len=(18+(i*17)%31)*Math.min(1,t*4),s=i%2?-1:1;
    switch(currentMountainIdx){
      case 0:{
        const u=x+s*len*.23;
        L(x,y,u,y-len,'#204336',4);L(x+2,y,u+2,y-len,c,2);
        for(const j of [.38,.73]){
          const z=x+(u-x)*j,v=y-len*j;
          L(z,v,z+6,v,'#ded287');L(z+2,v,z+14*s,v-7,'#53875e',2);
          L(z+6*s,v-3,z+17*s,v-5,ivory);
        }break;
      }
      case 1:{
        const u=x+s*9;
        L(x-5,y,u,y-len,'#4289aa',4);L(x+4,y,u,y-len,c,3);
        L(x,y,u,y-len,'#f6ffff');L(x,y-8,x-s*9,y-21,ivory);break;
      }
      case 2:{
        R(x,y,8+11*t,'#714584',.68,2);
        R(x,y,7+11*t,c,.68);
        for(const d of [-1,1])L(x,y,x+d*7,y-len*.52,brass,2);
        D(x,y-len*.65,ivory,2);break;
      }
      case 3:{
        const v=y-42*(1-Math.min(1,t*5)),u=x-s*7;
        L(x,v,u,v-36,lacquer,4);L(x+2,v,u+2,v-32,ivory,2);
        L(u-6,v-24,u+11,v-26,c,2);D(u+1,v-35,brass,2);break;
      }
      case 4:{
        for(let j=0;j<4;j++){
          const u=x+s*j*3,h=len*(1-j*.17);
          L(u,y,u-5,y-h*.54,'#9a2419',3);L(u-5,y-h*.54,u+4,y-h,'#ef6534',2);
          L(u,y,u+1,y-h*.48,brass,2);
        }
        D(x,y-len-6,ivory);break;
      }
    }
  }
  // Two wardens and a summit lord per mountain. Combat IDs remain network-compatible.
  const courts=[
    ['#89d7a0','竹笠客·沈篁','听瀑使·裴澈','竹海剑隐·沈听竹','竹阵依次破土，穿过空隙'],
    ['#9addff','雪狩·白朔','玄冰侯·韩铮','寒江孤客·萧寒舟','霜潮将至，进入冰眼'],
    ['#dfafff','守钟僧·了尘','金身罗汉·慧寂','伏魔罗汉·释无戒','钟波逐圈向外，避开红环'],
    ['#ffca79','试剑客·陆铸','守冢人·孤衡','万剑宗师·独孤长风','剑阵先纵后横，留意落剑'],
    ['#ff9463','丹陛卫·朱翎','镇塔使·赤麟','焚天教主·上官烬','半血浴火，双刀回扫']
  ];
  function lord(kind,m=currentMountainIdx,f=currentFloor){
    const tier=kind==='demon'?2:f===2?1:0,book=courts[m];
    return {tier,m,row:m*3+tier,name:book[tier+1],color:book[0],hint:book[4]};
  }
  const demonArts=[
    ['斜竹扫叶','青篁穿心','风过三林','竹影夹击'],
    ['裂霜斩','踏雪追猎','乱雪飞刀','雪崩双落'],
    ['金刚推掌','伏魔长印','五指拈花','双莲镇地'],
    ['回身断水','御剑破空','千锋列阵','双剑合璧'],
    ['错金剪','贯日流火','流焰飞刃','双星坠地']
  ];
  let castSerial=0;
  // Each entry is one ordinary exchange. Multiple strokes share a locked bearing.
  // Reach, arc half-angle, preparation time, fraction of attack power, recovery.
  const lordStrokes={
    thrust:  [133,.36,.42,.29,.32],
    sweep:   [115,1.17,.45,.29,.34],
    return:  [108,1.38,.47,.31,.38],
    back:    [118,1.68,.49,.32,.38],
    quick:   [104,.98,.39,.19,.28],
    reverse: [109,1.08,.43,.21,.29],
    thrust2: [129,.42,.48,.23,.32],
    side:    [135,.38,.46,.30,.35],
    staff:   [137,1.24,.54,.34,.43],
    slam:    [124,.61,.63,.39,.49],
    cross:   [119,.91,.53,.34,.39],
    bow:     [315,0,.55,.26,.38],
    bash:    [96,1.02,.41,.26,.34]
  };
  const exchanges=[
    [['thrust'],['sweep']], [['quick','reverse'],['return']],
    [['thrust'],['sweep'],['back']],                 // 沈听竹
    [['bash']], [['sweep'],['slam']],
    [['quick','reverse'],['thrust'],['back']],     // 萧寒舟
    [['staff'],['thrust']], [['slam'],['return']],
    [['staff'],['thrust'],['slam']],                // 释无戒
    [['side'],['quick']], [['slam'],['sweep']],
    [['quick','reverse','thrust2'],['side']],       // 独孤长风
    [['thrust'],['return']], [['staff'],['slam']],
    [['quick','reverse'],['cross'],['reverse','quick']] // 上官烬
  ];
  function startExchange(e,tgt,d,room){
    if(e.attackCd>0||e.spawnGrace>0||e.recover>0||!tgt||tgt.downed)return false;
    const row=lord(e.type).row,book=exchanges[row],index=e.exchangeIndex||0;
    const combo=row===3&&d>96?['bow']:book[index%book.length];
    const move=combo[0],range=lordStrokes[move][0];
    if(d>range||!hasLineOfSight(e.x,e.y,tgt.x,tgt.y,room))return false;
    let a=direction(e,tgt);
    if(move==='side'){
      const step=at(e,a+Math.PI/2*e.orbitDir,29);
      const dest=clampDashToWalkable(e.x,e.y,step.x,step.y,e.r,room.id);
      if(distance(dest,tgt)<=range&&hasLineOfSight(dest.x,dest.y,tgt.x,tgt.y,room)){
        Object.assign(e,dest);a=direction(e,tgt);e.orbitDir*=-1;
      }
    }
    e.exchangeIndex=index+1;
    e.facingAngle=a;
    e.telegraph=prepareStroke(move,a,combo.slice(1));
    return true;
  }
  function prepareStroke(move,angle,rest){
    const time=lordStrokes[move][2];
    return {kind:'ordinary',move,angle,rest,timer:time,maxTimer:time};
  }
  function strikeZone(hit){
    const [reach,half]=lordStrokes[hit.move];
    return sector(hit,hit.angle,reach,half);
  }
  function applyStroke(e,hit,room){
    if(!room||e.hp<=0||hit.serial<=(e.lastStroke||0))return;
    e.lastStroke=hit.serial;
    e.strikeEnd=elapsedTime+.18;e.strikeMove=hit.move;
    if(hit.move==='bow'){
      SFX.shoot();
      if(!isCoopGuest()){
        const speed=365;
        enemyBullets.push({arrow:++nextArrow,x:hit.x,y:hit.y,vx:Math.cos(hit.angle)*speed,vy:Math.sin(hit.angle)*speed,
          r:7,char:'矢',color:'#a5dbff',dmg:hit.damage,life:lordStrokes.bow[0]/speed,srcUid:e.uid});
      }
      return;
    }
    const zone=strikeZone(hit);
    const heavy=hit.move==='slam'||hit.move==='staff';
    if(heavy)SFX.heavySwing();else SFX.slash();
    const life=heavy?.26:.19;
    vfx.push({type:'ordinary',zone,move:hit.move,color:courts[currentMountainIdx][0],room:room.id,life,maxLife:life});
    if(!player.downed&&dungeon.currentRoomId===room.id&&inZone(zone,player)&&hasLineOfSight(hit.x,hit.y,player.x,player.y,room)){
      hurtPlayer(hit.damage,hit.x,hit.y,e,e.uid+'_stroke_'+hit.serial);
    }
  }
  function resolveStroke(e,tg,room){
    const [,,,power,recovery]=lordStrokes[tg.move];
    const hit={serial:++castSerial,x:e.x,y:e.y,angle:tg.angle,move:tg.move,damage:Math.max(1,Math.round(e.dmg*power))};
    // Commit the release before a local counter can kill or stagger the attacker.
    if(isCoopHost())coopSend({type:'lord_strike',uid:e.uid,trip:dungeon.trip,hit});
    applyStroke(e,hit,room);
    if(e.hp<=0||e.freezeTimer>0||state!=='playing')return;
    if(tg.rest.length){
      e.telegraph=prepareStroke(tg.rest[0],tg.angle,tg.rest.slice(1));
      // Leave a visible beat between strokes, even at low frame rates.
      e.telegraph.timer+=.09;
    }else{
      e.recover=recovery;
      e.attackCd=recovery+(e.type==='demon'?.86:1.06);
    }
  }
  function drawOrdinary(v,progress){
    const z=v.zone,room=dungeon.rooms[v.room];
    if(!room)return;
    const t=Math.floor(progress*23)/23;
    ctx.save();ctx.beginPath();ctx.rect(room.x,room.y,room.w,room.h);ctx.clip();
    traceZone(z);ctx.clip();ctx.translate(z.x,z.y);ctx.rotate(z.a);
    const {dot,line}=inkBrush(ctx,1.65);
    const bright='#fff6d9',dark='#49312b';
    ctx.globalAlpha=Math.min(1,2*(1-progress));
    if(['thrust','side','thrust2','slam'].includes(v.move)){
      const wide=v.move==='slam',x0=26+t*56;
      for(let i=-2;i<=2;i++){
        const y=i*(wide?6:2);
        line(x0+Math.abs(i)*6,y,z.r-2-Math.abs(i)*(wide?9:5),0,i?i%2?v.color:dark:bright,i?1:2);
      }
      if(wide)for(let i=0;i<9;i++)dot(89+Math.cos(i*7)*29*t,Math.sin(i*13)*39*t,i%2?dark:v.color,2);
    }else{
      const reversed=['reverse','back','return'].includes(v.move);
      for(let j=0;j<(v.move==='cross'?2:1);j++){
        const sign=(reversed?-1:1)*(j?-1:1);
        const samples=Math.ceil(1.25*z.r*z.half);
        for(let i=0;i<=samples;i++){
          const f=i/samples,b=sign*(2*f-1)*z.half;
          const d=z.r*(.69+.29*f)-t*5,thick=1+Math.sin(f*Math.PI)*(1-t)*8;
          const x=Math.cos(b),y=Math.sin(b);
          line(x*d,y*d,x*(d-thick),y*(d-thick),v.color);
          dot(x*d,y*d,bright);
        }
      }
    }
    ctx.restore();
  }


  function planLord(e,tgt,room){
    const {tier,m}=lord(e.type),big=tier===2;
    const a=direction(e,tgt),c={x:room.cx,y:room.cy},turn=e.phaseStep++;
    const waves=[];
    const line=(o,b,length,width)=>lane(o,at(o,b,length),width);
    const wave=(label,time,damage,...zones)=>waves.push({kind:'court',cast:++castSerial,label,angle:a,timer:time,maxTimer:time,
      damage:Math.round(e.dmg*damage),zones});
    const fan=(n,d,s,r)=>Array.from({length:n},(_,i)=>line(e,a+(i-(n-1)*.5)*s,d,r));
    const cross=(o,b,w,d)=>lane(at(o,b,d),at(o,b,-d),w);
    if(!big){
      const alt=turn%2;
      if(turn%3===2){
        const i=m*2+tier;
        const third=['青锋挑月','并蒂流光','连弓三叠','开天钺','行者伏虎','碎石流星','听风点剑','崩岳式','连营枪','截江戟'][i];
        const steps=[line(e,a,328,23)];
        const zones=[
          steps,[line(e,a-.28,282,24),line(e,a+.28,282,24)],fan(3,420,.17,15),
          [sector(e,a,191,1.58)],[cross(tgt,a,27,162)],[disk(tgt,77),disk(e,111)],
          [line(e,a,410,21)],[sector(e,a,159,1.17)],[...fan(3,300,.31,21)],[cross(e,a,34,228)]
        ];
        wave(third,.81,.72,...zones[i]);
        if(i===2||i===8)wave('回身再击',.58,.4,line(e,a,381,17));
      }else
      switch(m*2+tier){
        case 0:alt?wave('折竹',.71,.72,sector(e,a,146,1.26)):wave('穿林',.82,.75,...fan(3,300,.55,15));break;
        case 1:alt?wave('飞瀑落',.85,.85,disk(tgt,99)):wave('回澜',.9,.78,disk(e,211,70));break;
        case 2:alt?wave('雪牙',.8,.72,...fan(2,318,.34,23)):wave('寒狩',.84,.8,line(e,a,350,39));break;
        case 3:alt?wave('冰甲裂',.76,.8,disk(e,138)):wave('玄冰锁',.96,.8,cross(tgt,0,28,170),cross(tgt,Math.PI/2,28,170));break;
        case 4:alt?wave('暮鼓',.84,.83,disk(tgt,87)):wave('晨钟',.98,.83,disk(e,205,96));break;
        case 5:alt?wave('金刚掌',.72,.78,sector(e,a,182,.92)):wave('伏虎印',.9,.71,...fan(5,252,.7,18));break;
        case 6:alt?wave('拂锋',.71,.79,sector(e,a,184,1.52)):wave('试剑',.77,.82,line(e,a,372,27));break;
        case 7:alt?wave('葬剑',.86,.8,disk(tgt,103)):wave('错刃',.9,.78,cross(tgt,.78,26,202),cross(tgt,-.78,26,202));break;
        case 8:alt?wave('焰尾',.72,.79,sector(e,a,155,1.95)):wave('朱羽',.82,.75,...fan(5,323,.46,17));break;
        case 9:alt?wave('离火',.8,.82,disk(e,214,80)):wave('锁塔',.93,.84,disk(tgt,85),disk(e,114));break;
      }
    }else{
      const enraged=e.hp<=e.maxHp*.5;
      const [sweep,pierce,spray,trap]=demonArts[m];
      // Two regular turns between rituals. Aim is fixed when each warning appears.
      const phase=turn%3,near=distance(e,tgt)<168;
      const ritual=phase===0||(m===4&&enraged&&!e.awakened);
      if(enraged&&!e.secondForm){
        e.secondForm=true;
        const moves=['风竹折枝','寒江独渡','横杖镇关','开匣问天','焚心双斩'];
        const choices=[[sector(e,a,217,1.62)],[line(e,a,453,42)],[disk(e,243,86)],fan(6,457,.41,16),[sector(e,a,187,1.49),sector(e,a+Math.PI,187,1.49)]];
        wave(moves[m],1.09,.56,...choices[m]);
        if(m===4)wave('回身照夜',.71,.42,disk(tgt,119));
      }else if(!ritual&&phase===2&&turn%9===8){
        wave(['一叶惊秋','横舟断水','降龙杖','剑履山河','烬火连斩'][m],enraged?.72:.9,.47,
          ...[[disk(tgt,96),disk(e,81)],[cross(tgt,a,29,242)],[line(e,a,288,54)],fan(5,315,.64,21),[sector(e,a,226,1.57)]][m]);
        waves[0].basic=true;
      }else if(!ritual){
        const tempo=enraged?.9:1;
        if(phase===1&&near){
          wave(sweep,.72*tempo,.49,sector(e,a,169,1.32));
          if(m===1||m===3)wave('回锋',.58,.36,sector(e,a+1.25,152,1.04));
        }else if(phase===1){
          const length=Math.min(478,distance(e,tgt)+58);
          wave(pierce,.89*tempo,.56,line(e,a,length,m===2?46:32));
          if(m===0||m===1){
            const end=at(e,a,Math.max(0,length-113));
            waves[0].advance=clampDashToWalkable(e.x,e.y,end.x,end.y,e.r,e.roomId);
          }
        }else if(Math.floor(turn/3)%2===0){
          wave(spray,.93*tempo,.43,...fan([3,5,5,4,7][m],382,.41,15));
        }else{
          const flank=at(tgt,a+Math.PI/2,118);
          wave(trap,1.04*tempo,.48,disk(tgt,79),disk(flank,62));
          if(m===2||m===4)wave('残响',.73,.37,disk(tgt,163,95));
        }
        for(const w of waves)w.basic=true;
      }else if(m===0){
        // Parallel walls with half-pitch offsets. The central stalk locks on before winding up.
        const b=turn%2?Math.PI/2:0;
        for(let i=0;i<(enraged?3:2);i++){
          const stripes=[];
          for(let j=-5;j<=5;j++)stripes.push(cross(at(tgt,b+Math.PI/2,j*132+i%2*66),b,19,860));
          wave(i?'竹浪回锋':'千竿破土',i?.67:1,.50,...stripes);
        }
      }else if(m===1){
        if(turn%2===0){
          const eye=at(tgt,direction(tgt,c),Math.min(118,distance(tgt,c)));
          wave('霜潮 · 入眼',1.52,.86,disk(eye,1100,enraged?78:99));
          wave('碎冰 · 离眼',1.06,.64,disk(eye,enraged?102:92));
        }else wave('寒锋破雪',.99,.68,...fan(enraged?7:5,402,.44,17));
      }else if(m===2){
        const o=turn%2?tgt:e;
        wave('梵钟一响',1.05,.56,disk(o,85));
        wave('梵钟二响',.73,.55,disk(o,177,92));
        wave('梵钟三响',.73,.55,disk(o,275,182));
        if(enraged)wave('余音返照',.91,.6,disk(o,140));
      }else if(m===3){
        const b=turn%2?.7854:0;
        for(let j=0;j<2;j++){
          const dir=b+j*Math.PI/2;
          wave(j?'横断山河':'纵剑悬天',j?.76:.94,.55,...[-1,0,1].map(i=>cross(at(tgt,dir,148*i),dir+Math.PI/2,25,850)));
        }
        if(enraged)wave('百兵归一',.78,.67,line(e,a,527,48));
      }else{
        if(enraged&&!e.awakened){
          e.awakened=true;
          wave('浴火 · 退散',1.35,.72,disk(e,193));
          wave('赤刃回鞘',1.12,.75,disk(e,405,138));
        }else{
          const b=a+Math.PI*(turn%2?1:0);
          wave('双刀开阵',.96,.61,sector(e,b,375,.79),sector(e,b+Math.PI,375,.79));
          wave('回天焚刃',.85,.61,sector(e,b+1.57,375,.79),sector(e,b-1.57,375,.79));
          if(enraged)wave('日陨',.87,.65,disk(tgt,103),disk(e,111));
        }
      }
    }
    e.telegraph=waves.shift();e.ritual=waves;e.facingAngle=a;SFX.alert();
  }
  function courtImpact(e,w,room){
    const color=courts[currentMountainIdx][0];
    vfx.push({type:'court',room:room.id,zones:w.zones,color,life:.34,maxLife:.34});
    addShake(e.type==='demon'?5:3);SFX.heavySwing();
    if(!player.downed&&dungeon.currentRoomId===room.id&&w.zones.some(z=>inZone(z,player)))
      hurtPlayer(w.damage,e.x,e.y,e,e.uid+'_court');
  }
  function courtPaint(zones,room,color,t,strike=false){
    if(!room)return;
    ctx.save();ctx.beginPath();ctx.rect(room.x,room.y,room.w,room.h);ctx.clip();
    const density=effectDensity();
    for(const z of zones){
      if(z.end&&(Math.max(z.x,z.end.x)+z.r<room.x||Math.min(z.x,z.end.x)-z.r>room.x+room.w||
        Math.max(z.y,z.end.y)+z.r<room.y||Math.min(z.y,z.end.y)-z.r>room.y+room.h))continue;
      edgeZone(z,strike?color:'#ba311f',1,strike?.45:.18+.18*t);
      ctx.save();traceZone(z);ctx.clip();
      if(!strike){
        const inner=z.end?{...z,r:z.r*t}:{...z,r:z.inner+(z.r-z.inner)*t};
        edgeZone(inner,ivory,.94,.14);
        if(z.inner>0&&z.r>800){
          ctx.restore();edgeZone(disk(z,z.inner),jade,1,.23);continue;
        }
      }else{
        const n=Math.ceil(24*density);
        for(let k=0;k<n;k++){
          const a=k*2.4,d=z.inner+(z.r-z.inner)*((k*7%19)/19);
          const p=z.end?at(z,direction(z,z.end),distance(z,z.end)*k/n):at(z,a,d);
          if(p.x>=room.x&&p.x<=room.x+room.w&&p.y>=room.y&&p.y<=room.y+room.h)courtBurst(p,t,k,color);
        }
      }
      ctx.restore();
    }
    ctx.restore();
  }
  function lordCell(e,fall,hurt,walk,gait){
    const row=lord(e.type).row;
    const late=e.type==='demon'&&e.hp<=e.maxHp*.5;
    const tg=e.telegraph,ordinary=tg?.kind==='ordinary';
    const high=['slam','reverse','back','cross','return'].includes(tg?.move);
const time=tg?tg.timer/Math.max(.001,tg.maxTimer):0,windup=time>.68?7:time>.25?(high?8:3):(high?3:8);
    const strike=late||['thrust','thrust2','side','reverse','back','cross'].includes(e.strikeMove)?9:4;
    const cell=fall?6:e.strikeEnd>elapsedTime?(e.strikeEnd-elapsedTime<.085?(strike===9?11:10):strike):ordinary?windup:hurt?5:tg?(late?8:3):walk?1+gait%2:late?7:0;
    return ['lords',row*12+cell];
  }
  function startBossIntro(room,kind,remote=null){
    const big=kind==='demon',general=kind==='miniboss';
    const info=lord(kind);
    const cfg={...info,r:general?25:big?35:32,name:general?'巡山悍将':info.name};
    const sp=remote||findSafeBossSpawnPoint(room,cfg.r);
    bannerTimer=0;waveBanner.classList.remove('show');bossHudBar.classList.add('hidden');
    dismissTeamBag();
    state='boss_intro';resetAllWeaponHolds();syncClassControls();enemyBullets=[];
    bossIntroState={room,x:sp.x,y:sp.y,kind,cfg,timer:0,duration:big?3.65:general?.92:1.2,spawned:false,stage:0};
    if(isCoopHost())coopSend({type:'entrance',roomId:room.id,kind,x:sp.x,y:sp.y});
    SFX.thunder();addShake(4);
  }
  function updateBossIntro(dt){
    const bi=bossIntroState;if(!bi){state='playing';return}
    const {cfg,kind}=bi,big=kind==='demon';
    bi.timer+=dt;
    const t=bi.timer/bi.duration;
    camera.x+=(bi.x-camera.x)*Math.min(1,dt*6);
    camera.y+=(bi.y-58-camera.y)*Math.min(1,dt*6);
    if(!bi.stage&&t>=.26){bi.stage=1;SFX.array();SFX.katanaDraw()}
    if(bi.stage===1&&t>=.55){
      bi.stage=2;SFX.heavySwing();addShake(big?10:4);
      if(big)vfx.push({type:'skyBolt',x:bi.x,y:bi.y,color:cfg.color,life:.45,maxLife:.45});
    }
    if(!bi.spawned&&t>=.76){
      bi.spawned=true;
      if(!isCoopGuest())spawnEnemyInRoom(bi.room,bi.x,bi.y,kind,true);
      SFX.execute();addShake(big?12:5);
      const life=big?.66:.36;
      vfx.push({type:'ring',x:bi.x,y:bi.y,r:12,maxR:big?242:135,color:cfg.color,life,maxLife:life});
      addParticles(bi.x,bi.y,cfg.color,big?32:12,210,{kind:'shard'});
    }
    stepAmbientVfx(dt);
    if(t>=1){
      bossIntroState=null;state='playing';syncClassControls();updateHUD();
      if(big)showBanner(cfg.hint,2.1);
      lastTime=performance.now();
    }
  }
// Cache only the two outline rings. The actual hero and weapon keep their own palettes.
// Local identification stays under the boots. Companions retain their P2–P4 labels.
function playerFootRing(p,hidden){
 if(p.downed)return;
 ctx.save();ctx.translate(Math.round(p.x),Math.round(p.y+p.r*.83));
 ctx.scale(1/aspectX(),1);
 const c=hidden?jade:'#ffdb75',edge=hidden?'#183938':'#432415';
 const {ring,dot}=inkBrush(ctx,1.45);
 const radius=34+.65*Math.sin(elapsedTime*3.4);
 ctx.globalAlpha=hidden?.74:.95;
 ctx.fillStyle=hidden?'#55dbc122':'#ffb7461f';
 ctx.beginPath();ctx.ellipse(0,0,radius,12,0,0,Math.PI*2);ctx.fill();
 ring(-1,-1,radius,edge,.36,3);
 ring(0,0,radius,c,.36,1.6);
 for(const a of [.32,Math.PI+.32])ring(0,0,radius,'#fff6ce',.36,1.6,a,.9);
 for(const d of [-1,1]){
  dot(d*(radius+3)-2,-2,edge,3.5);dot(d*(radius+3)-1,-1,c,2);
 }
 ctx.restore();
}
function arenaFloor(m,x,y,w,h){
 const img=ASSET_IMGS.summit;
 if(!isAssetReady(img))return;
 ctx.save();
 ctx.drawImage(img,m%2*768+3,Math.floor(m/2)*341+3,762,335,x,y,w,h);
 const shadow=ctx.createLinearGradient(x,y,x,y+h);
 shadow.addColorStop(0,'#11151dea');shadow.addColorStop(.15,'#19252d2a');
 shadow.addColorStop(.72,'#1921230f');shadow.addColorStop(1,'#14152187');
 ctx.fillStyle=shadow;ctx.fillRect(x,y,w,h);ctx.restore();
}
function weatheredEdge(r,links){
 const {x,y,w,h,cx,cy}=r;
 if(!isAssetReady(ASSET_IMGS.summit))return;
 ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
 for(let side=0;side<4;side++){
  ctx.save();ctx.translate([x,x+w,x+w,x][side],[y,y,y+h,y+h][side]);
  ctx.rotate(side*Math.PI/2);const d=side%2?h:w;
  const gate=links.find(c=>side%2?c.dir==='h'&&Math.sign(c.x-cx)===(side===1?1:-1):c.dir==='v'&&Math.sign(c.y-cy)===(side===0?-1:1));
  for(let j=0;j<d;j+=45){
   if(gate&&Math.abs(j-d*.5)<95)continue;
   const depth=20+12*Math.sin(j*.031+r.id+side)*Math.cos(j*.066);
   ctx.globalAlpha=.36;
   ctx.drawImage(ASSET_IMGS.summit,820+(j*7)%433,750+(side*33)%154,110,74,j,0,46,depth);
   ctx.globalAlpha=.68;
   fragment('moss',j-17,-18,62,depth+25);
   for(let i=0;i<5;i++){
    const u=j+i*9,v=depth*(.64+.72*Math.sin(u*13))+(i%3)*6;
    ctx.fillStyle=['#39432c','#989148','#585b30','#b09a5b','#53613d'][i];ctx.fillRect(u,v,5,2);
    ctx.fillRect(u+3,v-2,4,2);
   }
  }
  if(gate&&side!==0){
   ctx.globalAlpha=.9;
   ctx.translate(d/2,0);
   for(let i=0;i<3;i++){
    ctx.fillStyle=['#524f3e','#7b7860','#989078'][i];ctx.fillRect(-66+i*2,i*5,132-4*i,5);
    ctx.fillStyle='#454434';ctx.fillRect(-66+i*2,4+i*5,132-4*i,1);
   }
  }
  ctx.restore();
 }
 ctx.restore();
}
function mountainDetail(ctx,m,t){
 const {dot,line,ring}=inkBrush(ctx,1.8);

 if(m===3){
  for(let i=-2;i<=2;i++){
   const rise=Math.min(1,t*2.5),sway=Math.sin(t*8+i);
   ctx.save();ctx.translate(i*18*rise,-46+sway*3);ctx.rotate(i*.39*rise);
   const y=-33-42*rise-4*(i%2);
   ctx.fillStyle='#1d1a24';ctx.fillRect(-3,y,7,-y-10);
   ctx.fillStyle='#5d8287';ctx.fillRect(-2,y,5,-y-23);
   ctx.fillStyle='#ebedcf';ctx.fillRect(-1,y-3,2,-y-20);
   ctx.fillStyle='#c19854';ctx.fillRect(-9,-25,19,3);ctx.fillRect(-2,-12,5,4);
   ctx.fillStyle='#974330';ctx.fillRect(0,-22,2,10);ctx.fillRect(1,-8,2,6);
   ctx.restore();
  }
 }
 if(m===4&&t<.46){
  ctx.save();ctx.globalAlpha*=Math.min(1,(.46-t)*9);
  ctx.fillStyle='#301622';ctx.fillRect(-37,-115,74,110);
  ctx.fillStyle='#541c29';ctx.fillRect(-31,-108,62,94);
  for(const side of [-1,1]){
    const x=side*38;
    line(x,-114,x,-5,'#290e17',5);line(x,-114,x,-5,'#8a4329',3);
    line(x,-114,x,-7,'#cc9552');line(x,-110,0,-125,brass,2);
    for(let j=0;j<4;j++)ring(side*(36-j*6),-114-j*2,6,'#da9c48',.73);
    line(x,-25,side*55,-25,'#5c3729',5);line(x,-27,side*55,-27,brass,2);
    line(side*51,-25,side*51,-2,'#70412a',4);ring(side*51,-27,5,brass);
  }
  ctx.restore();
 }
 if(m===0||m===1||m===4){
  for(let j=0;j<19;j++){
   const x=(j*127+t*60)%184-92,y=(j*91+t*248)%142-143;
   line(x,y,x+4,y+(m===1?1:-4),m===0?'#a8c36b':m===1?'#f1faff':'#e36c42');
  }
 }
 if(m===2&&t>.49)ring(0,0,92*Math.min(1,(t-.49)*4),'#d89853',.26);
}
function revealLord(g,bi){
 const t=bi.timer/bi.duration,{cfg,kind}=bi,big=kind==='demon',general=kind==='miniboss';
 const alpha=Math.min(1,t*9,(1-t)*6),m=cfg.m;
 const [title,name]=cfg.name.split('·');
 const quote=big?['竹响三声，剑已出鞘。','雪过无痕，刀过无声。','且听一声钟。','且看这万剑归于何处。','这一刀，断尽旧恩仇。'][m]:'闯过此关，再论高下。';
 g.save();g.globalAlpha=alpha;g.fillStyle='#0b1015';
 const bar=Math.round(Math.min(viewH*.112,64)*Math.min(1,t*9));
 g.fillRect(0,0,viewW,bar);g.fillRect(0,viewH-bar,viewW,bar);
 g.translate(viewW/2,viewH/2);const z=Math.min(viewW/880,viewH/495);g.scale(z,z);g.imageSmoothingEnabled=false;
 const edge=g.createLinearGradient(-440,0,440,0);
 edge.addColorStop(0,'#12151800');edge.addColorStop(.33,'#0e1317d8');edge.addColorStop(.75,'#0e1115dd');edge.addColorStop(1,'#1b181600');
 g.fillStyle=edge;g.fillRect(-440,-202,880,404);
 if(!general&&isAssetReady(ASSET_IMGS.lords)){
  g.save();
  const ease=Math.min(1,t*2.4);
  g.translate(-115-(m===2||m===4?0:126*(1-ease)**2),132);
  const s=big?2.08:1.67;g.scale(-s,s);
  if(big)mountainDetail(g,m,t);
  if(big&&m===0&&t<.41)g.translate(-11*Math.sin(t*8),2*Math.sin(t*19));
  if(big&&m===1&&t>.48&&t<.85){
    const pen=inkBrush(g,1.6);
    const progress=(t-.48)/.37;
    for(let j=0;j<36;j++){
     const x=-j*4*progress-9,y=-12-Math.sin(progress*Math.PI)*(4+j%7)*Math.abs(Math.sin(3.76*j))*3;
     pen.line(x,y,x-4,y-2,j%3?'#a8d4e6':ivory);
    }
  }
  if(big&&m===4&&t>.34&&t<.74){
    const u=(t-.34)*2.5;
    g.save();g.translate(6+u*85,-81-Math.sin(u*4)*17);g.rotate(u*.86);g.globalAlpha*=Math.min(1,(1-u)*4);
    for(let i=0;i<45;i++){
      g.fillStyle=['#2c1420','#5a1325','#801d27','#c07a39'][i%12===0?3:Math.floor(i/7)%3];
      g.fillRect(i,Math.round(7*Math.sin(i*.15+t*17)),1,62-i*.65+Math.sin(i*.35)*4);
    }g.restore();
  }
  let pose=t<.37?1+Math.floor(12*t)%2:t<.54?3:t<.69?4:0;
  if(big&&t<.37)pose=[7,pose,10,11,10][m];
  g.drawImage(ASSET_IMGS.lords,pose*224,cfg.row*144,224,144,-112,-144,224,144);
  if(big&&t>.51&&t<.8){
   const pen=inkBrush(g,1.6),q=(t-.51)/.29;
   if(m===0||m===1||m===4){
    for(let i=0;i<(m===4?2:1);i++)pen.line(46,-49-i*40,-q*142,-93+i*74,ivory,2);
   }
   for(let i=0;i<18;i++)pen.dot(-Math.sin(i*13)*111*q,-10-(i%5)*14*Math.sin(q*3),cfg.color,2);
  }
  g.restore();
 }
 const vertical=(word,x,y,size,color)=>{
  g.font='bold '+size+'px '+FONT_JH;g.textAlign='center';g.textBaseline='middle';
  [...word].forEach((ch,i)=>{g.fillStyle='#130f10';g.fillText(ch,x+3,y+i*(size+4)+3);g.fillStyle=color;g.fillText(ch,x,y+i*(size+4))});
 };
 g.translate(0,(1-Math.min(1,t*5))*38);
 vertical(title,general?0:240,-125,26,cfg.color);
 if(name)vertical(name,173,-85,47,ivory);
 g.fillStyle='#942f25';g.fillRect(224,19,33,67);
 vertical(general?'巡守':big?'绝顶':'守关',240,36,21,'#ffe7b9');
 g.textAlign='center';g.font='21px '+FONT_JH;g.fillStyle='#f4e6c1';g.fillText(quote,0,175);
 g.restore();
}

  function startBossExecution(boss, killerIsAlly = false) {


    dismissTeamBag();
    boss.hp = 0; state = 'execute'; resetAllWeaponHolds(); syncClassControls(); enemyBullets = [];
    SFX.execute(); addShake(10);
    const firstAlly = allies.values().next().value || null;
    const actor = (killerIsAlly && firstAlly) ? firstAlly : player;
    executionState = { boss, bossX: boss.x, bossY: boss.y, timer: 0, duration: 1.95, stage: 0, title: actor.classId==='lancer'?'银 龙 · 破 九 霄':actor.classId === 'warrior' ? '开 天 · 断 岳 斩' : '无 间 · 樱 雷 一 闪', classId: actor.classId, killerIsAlly };
  }
  function updateBossExecution(dt) {
    const ex = executionState; if (!ex) { state = 'playing'; return; }
    const firstAlly = allies.values().next().value || null;
    const actor = (ex.killerIsAlly && firstAlly) ? firstAlly : player;
    ex.timer += dt;
    camera.x += (ex.bossX - camera.x) * Math.min(1, dt * 9); camera.y += (ex.bossY - camera.y) * Math.min(1, dt * 9);
    const beat = Math.floor(ex.timer / 0.26);
    if (beat > ex.stage && beat <= 5) {
      ex.stage = beat;
      if(ex.classId==='lancer'){
        const a=beat===5?0:beat*1.55;
        actor.x=ex.bossX-119*Math.cos(a);actor.y=ex.bossY-119*Math.sin(a);actor.aimAngle=a;
        markPose(actor,26,a,.3);actor.artPose.left=.18;
        SFX.parry();addShake(beat===5?12:4);
        vfx.push({type:'dimLine',x:ex.bossX,y:ex.bossY,angle:a,len:beat===5?370:230,color:beat===5?'#fff3ae':'#a5efff',life:.35,maxLife:.35});
      }else if (ex.classId === 'warrior') {
        if (beat <= 2) { actor.x = ex.bossX; actor.y = ex.bossY - 85 - beat * 16; actor.aimAngle = Math.PI * 0.5; vfx.push({ type: 'ring', x: actor.x, y: actor.y, r: 58, maxR: 12, color: '#d97706', life: 0.28, maxLife: 0.28, lineW: 3 }); }
        else if (beat === 3 || beat === 4) { actor.x = ex.bossX; actor.y = ex.bossY + 60; actor.aimAngle = Math.PI * 0.5; SFX.heavySwing(); addShake(12); vfx.push({ type: 'dimLine', x: ex.bossX, y: ex.bossY, angle: Math.PI * 0.5, len: 380, color: '#b45309', life: 0.8, maxLife: 0.8 }); vfx.push({ type: 'slash', x: ex.bossX, y: ex.bossY, angle: Math.PI * 0.5, radius: 155, arc: 2.3, life: 0.4, maxLife: 0.4, color: '#d97706' }); }
      } else {
        if (beat <= 4) { const ang = beat * 1.38 + 0.3; actor.x = ex.bossX + Math.cos(ang) * 105; actor.y = ex.bossY + Math.sin(ang) * 105; actor.aimAngle = ang + Math.PI; SFX.katanaDraw(); addShake(8); vfx.push({ type: 'dimLine', x: ex.bossX, y: ex.bossY, angle: ang, len: 320, color: beat % 2 ? '#be185d' : '#b45309', life: 0.8, maxLife: 0.8 }); }
        else { actor.x = ex.bossX + 115; actor.y = ex.bossY + 12; actor.aimAngle = 0; actor.isSheathed = true; SFX.sheathFull();  }
      }
    }
    stepAmbientVfx(dt);
    if (ex.timer >= ex.duration) {
      SFX.slash(); addShake(12); actor.isSheathed = false;
      addParticles(ex.bossX, ex.bossY, '#b91c1c', 30, 280, { kind:'shard' });
      const bossRef = ex.boss; executionState = null; state = 'playing'; syncClassControls();
      const idx = enemies.indexOf(bossRef); if (idx >= 0) enemies.splice(idx, 1);
      onEnemyDeath(bossRef); lastTime = performance.now();
    }
  }

  function stepAmbientVfx(dt) {
    if (camera.shake > 0) camera.shake = Math.max(0, camera.shake - dt * 16);
    for (let i = afterimages.length - 1; i >= 0; i--) { afterimages[i].life -= dt; if (afterimages[i].life <= 0) afterimages.splice(i, 1); }
    for (let i = vfx.length - 1; i >= 0; i--) { vfx[i].life -= dt; if (vfx[i].life <= 0) vfx.splice(i, 1); }
    for (let i = particles.length - 1; i >= 0; i--) { const pt = particles[i]; pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.vx *= Math.pow(0.18, dt); pt.vy *= Math.pow(0.18, dt); if (pt.vrot) pt.rot += pt.vrot * dt; pt.life -= dt; if (pt.life <= 0) particles.splice(i, 1); }
    for (let i = floatTexts.length - 1; i >= 0; i--) { floatTexts[i].y += floatTexts[i].vy * dt; floatTexts[i].life -= dt; if (floatTexts[i].life <= 0) floatTexts.splice(i, 1); }
  }

  // --- Stealth Assassination (8-unit radius, cinematic kill, ZERO room aggro!) ---
  function startStealthAssassination(target) {
    if (!target || target.hp <= 0 || target.alerted || !player || !player.isStealth) return;
    state = 'stealth_kill';
    resetAllWeaponHolds();
    syncClassControls();
    const ox = player.x, oy = player.y;
    const backAng = target.facingAngle + Math.PI;
    const bx = target.x + Math.cos(backAng) * (target.r + player.r + 2);
    const by = target.y + Math.sin(backAng) * (target.r + player.r + 2);
    const pos = clampDashToWalkable(player.x, player.y, bx, by, player.r);
    for (let k = 0; k < 4; k++) {
      const t = k / 4;
      spawnAfterimage(ox + (pos.x - ox) * t, oy + (pos.y - oy) * t, player.r, '影', '#fda4af', '#991b1b', 0.34 - t * 0.05);
    }
    player.x = pos.x; player.y = pos.y;
    player.aimAngle = Math.atan2(target.y - player.y, target.x - player.x);
    player.invuln = Math.max(player.invuln, 0.7);

    SFX.katanaDraw(); SFX.slash(); addShake(6);
    vfx.push({ type: 'dimLine', x: target.x, y: target.y, angle: player.aimAngle + 0.42, len: 165, color: '#991b1b', life: 0.46, maxLife: 0.46 });
    vfx.push({ type: 'dimLine', x: target.x, y: target.y, angle: player.aimAngle - 0.42, len: 155, color: '#fde047', life: 0.42, maxLife: 0.42 });
    vfx.push({ type: 'slash', x: target.x, y: target.y, angle: player.aimAngle, radius: 74, arc: 2.2, life: 0.32, maxLife: 0.32, color: '#991b1b' });
    vfx.push({ type: 'ring', x: target.x, y: target.y, r: 10, maxR: 84, color: '#b91c1c', life: 0.38, maxLife: 0.38, lineW: 3.4 });
    addParticles(target.x, target.y, '#991b1b', 22, 240, { kind: 'spark' });
    addParticles(target.x, target.y, '#991b1b', 5, 170, { kind:'shard' });

    // Co-op Guest: immediately report authoritative silent assassination to Host so enemy dies on BOTH sides!
    if (isCoopGuest()) {
      coopSend({ type: 'ally_stealth_kill', uid: target.uid });
    }
    stealthKillState = { target, tx: target.x, ty: target.y, timer: 0, duration: 0.48, finished: false };
  }

  function updateStealthAssassination(dt) {
    const sk = stealthKillState;
    if (!sk) { state = 'playing'; return; }
    sk.timer += dt;
    camera.x += (sk.tx - camera.x) * Math.min(1, dt * 12);
    camera.y += (sk.ty - camera.y) * Math.min(1, dt * 12);
    stepAmbientVfx(dt);
    if (sk.timer >= sk.duration) {
      const target = sk.target;
      stealthKillState = null;
      state = 'playing';
      syncClassControls();
      if (target && target.hp > 0) {
        target.hp = 0;
        const idx = enemies.indexOf(target);
        if (idx >= 0) enemies.splice(idx, 1);
        // Solo/Host processes authoritative death; Guest receives authoritative kill/rewards from Host!
        if (!isCoopGuest()) onEnemyDeath(target, true);
      }
      lastTime = performance.now();
    }
  }

  // Generals award drops only, including on guests.
  function grantPersonalKillRewards(eType, ex, ey, isStealthKill = false) {
    if (!player) return;
    kills++; SFX.kill();killWill();
    if (eType === 'miniboss') {
      const potCnt = 1 + Math.floor(Math.random() * 2);
      for (let k = 0; k < potCnt; k++) {
        const ang = (Math.PI * 2 * k) / potCnt + Math.random() * 0.4;
        drops.push({ x: ex + Math.cos(ang) * 20, y: ey + Math.sin(ang) * 20, type: 'potion', char: '瓶', color: '#dc2626', life: 28 });
      }
      showStatus(`悍将掉落 ${potCnt} 瓶血瓶！`);
      return;
    }

    if (eType === 'demon') { player.hpRegen = Math.round(player.hpRegen || 0) + 1; showStatus(`破关 · 持续回血 +1/秒`); }

    const baseXpMap = { soldier: 9, archer: 9, shield: 11, boss: 135, demon: 260 };
    const floorXpMult = currentFloor <= 1 ? 1.0 : (currentFloor === 2 ? 1.35 : 1.75);
    const mtXpMult = 1 + currentMountainIdx * 0.55;
    const stealthMult = isStealthKill ? 1.80 : 1.0;
    const xpGain = Math.max(1, Math.round((baseXpMap[eType] || 9) * floorXpMult * mtXpMult * stealthMult));
    grantPlayerXp(xpGain);
    if (isStealthKill) showStatus(`暗杀经验 +80% (+${xpGain})`);

    const mtCoinScale = 1 + currentMountainIdx;
    let coinGain = 0;
    if (eType === 'demon') coinGain = (80 + Math.floor(Math.random() * 41)) * mtCoinScale;
    else if (eType === 'boss') coinGain = 120 + Math.floor(Math.random()*91);

    else coinGain = (1 + Math.floor(Math.random() * 3)) * mtCoinScale;
    player.copper = (player.copper || 0) + coinGain;
    if (coinGain >= 10) showStatus(`+${coinGain} 铜币`);

    if (eType === 'boss') {
      if (Math.random() < 0.30) {
        const eqId = rollWeightedEquipId(player.level || 1);
        const eqDef = getItemDef(eqId);
        spawnGroundEquipDrop(ex, ey, eqId, 0.35, 0);
        if (eqDef) showStatus(`${lord('boss').name}掉落 ${STAR_META[eqDef.star].label} ${eqDef.name}！`);
      }
    } else if (eType === 'demon') {
      // 5-star drops at Lv.40+ with 5% probability from Demon; otherwise 100% 1★~4★!
      const rolled5 = (player.level || 1) >= 40 && Math.random() < 0.05;
      const eqId = rolled5 ? rollEquipIdByExactStar(5) : rollWeightedEquipId(player.level || 1);
      const eqDef = getItemDef(eqId);
      spawnGroundEquipDrop(ex, ey, eqId, 0.35, 0);
      if (eqDef) showStatus(`${rolled5 ? '【五星神兵】' : lord('demon').name+'掉落 '}${STAR_META[eqDef.star].label} ${eqDef.name}！`);
    } else {
      if (Math.random() < 0.05) drops.push({ x: ex, y: ey, type: 'potion', char: '瓶', color: '#dc2626', life: 22 });
    }
  }

  // --- Enemy Death & Room Progression ---
  function onEnemyDeath(e, silentKill = false) {
    // Immediately purge dead enemy BEFORE skill modals or sync so dead Boss corpses NEVER linger or deal contact dmg!
    e.hp = 0; fallSprite(e);
    const deadIdx = enemies.indexOf(e);
    if (deadIdx >= 0) enemies.splice(deadIdx, 1);


    addParticles(e.x, e.y, e.color, (e.type === 'boss' || e.type === 'miniboss' || e.type === 'demon') ? 24 : 8, 170);
    vfx.push({ type: 'ring', x: e.x, y: e.y, r: e.r * 0.5, maxR: e.r * 2.1, color: e.color, life: 0.24, maxLife: 0.24, lineW: 2 });
    grantPersonalKillRewards(e.type, e.x, e.y, silentKill);
    if (isCoopHost()) {
      coopSend({ type: 'enemy_killed', uid: e.uid, eType: e.type, x: e.x, y: e.y, color: e.color, r: e.r, silentKill: !!silentKill });
      broadcastWorldSync();
    }

    if (!dungeon) return;
    const room = dungeon.rooms[e.roomId];
    if (!room || room.cleared) return;
    if (room.remainingToSpawn > 0 && !silentKill) room.spawnTimer = Math.min(room.spawnTimer, 0.22);

    // Non-boss rooms: stealth-assassinating all initial guards clears the room immediately with NO reinforcements!
    if (silentKill && room.state === 'stealth' && getRoomEnemiesCount(room.id) === 0) {
      if (room.type !== 'boss') {
        room.remainingToSpawn = 0;
        finishRoomClear(room, false, true);
        return;
      } else if (room.remainingToSpawn > 0) {
        const nextShift = Math.min(3, room.remainingToSpawn);
        for (let i = 0; i < nextShift; i++) {
          const pt = findSafeRoomPoint(room, 18, 140);
          const type = Math.random() < ARCHER_WEIGHT ? 'archer' : 'soldier';
          const ne = spawnEnemyInRoom(room, pt.x, pt.y, type, false);
          ne.facingAngle = Math.atan2(room.cy - pt.y, room.cx - pt.x);
          room.remainingToSpawn--;
        }
        updateHUD();
        return;
      }
    }

    if (room.remainingToSpawn <= 0 && getRoomEnemiesCount(room.id) === 0) {
      if (room.type === 'normal') {
        if (room.hasGeneral && !room.minibossSpawned) {
          room.minibossSpawned = true; room.state = 'boss_pending';
          startBossIntro(room, 'miniboss'); return;
        }
        finishRoomClear(room, e.type === 'miniboss');
      } else if (room.type === 'boss') {
        if (!room.bossSpawned) {
          room.bossSpawned = true; room.state = 'boss_pending';
          startBossIntro(room, currentFloor >= 3 ? 'demon' : 'boss'); return;
        } else finishBossRoomClear(room);
      }
    }
    updateHUD();
  }

  function finishRoomClear(room, defeatedMiniboss, stealthCleared = false) {
    room.cleared = true; room.state = 'cleared';
    if (dungeon.lockedRoomId === room.id) dungeon.lockedRoomId = null;
    if (isCoopHost()) coopSend({ type: 'room_cleared', roomId: room.id, defeatedMiniboss, stealthCleared, isBoss: false, floorNum: currentFloor });
    SFX.upgrade();
    if (stealthCleared) {
      vfx.push({ type: 'ring', x: player.x, y: player.y, r: 12, maxR: 135, color: '#15803d', life: 0.45, maxLife: 0.45, lineW: 3.5 });
      showBanner(`${room.name} · 潜行肃清，兵不血刃！`, 1.9);
      persistActiveSlot();
    } else {
      showBanner(`${room.name} · 已肃清`, 1.4);
      persistActiveSlot();
    }
    updateHUD();
  }

  function spawnPostDemonChestRoom(bossRoom) {
    if (!dungeon || dungeon.rooms.some(r => r.type === 'chest')) return;
    const {CELL_X,CELL_Y,CORR_W}=roomGrid(dungeon.mountainIdx);
    const [w,h]=[580,420];
    const occSet = new Set(dungeon.rooms.map(r => `${r.gx},${r.gy}`));
    const candidates = [[1, 0, '右'], [0, -1, '北'], [0, 1, '南'], [-1, 0, '左']];
    let pick = candidates.find(([dx, dy]) => !occSet.has(`${bossRoom.gx + dx},${bossRoom.gy + dy}`)) || candidates[0];
    const ngx = bossRoom.gx + pick[0], ngy = bossRoom.gy + pick[1];
    const cx = ngx * CELL_X, cy = ngy * CELL_Y;
    const newId = dungeon.rooms.length;
    const chestRoom = {
      id: newId, gx: ngx, gy: ngy, type: 'chest', name: '秘藏三箱阁', parentId: bossRoom.id,
      x: cx - w / 2, y: cy - h / 2, w, h, cx, cy,
      visited: false, peeked: true, fogAlpha: 0.55, cleared: true, state: 'safe',
      totalQuota: 0, remainingToSpawn: 0, spawnTimer: 0,
      minibossSpawned: false, bossSpawned: false, used: false, stairsOpen: false,
      chests: [
        { x: cx - 108, y: cy, opened: false, vanished: false },
        { x: cx,       y: cy - 32, opened: false, vanished: false },
        { x: cx + 108, y: cy, opened: false, vanished: false }
      ],
      chestPicked: false,
      winningChestIdx: Math.floor(Math.random() * 3),
      obstacles: []
    };
    chestRoom.obstacles = buildRoomObstacles(chestRoom);
    dungeon.rooms.push(chestRoom);
    if (pick[1] === 0) {
      const left = bossRoom.cx < chestRoom.cx ? bossRoom : chestRoom;
      const right = bossRoom.cx < chestRoom.cx ? chestRoom : bossRoom;
      dungeon.corridors.push({
        id: dungeon.corridors.length, aId: bossRoom.id, bId: newId, dir: 'h',
        x: left.x + left.w - 6, y: bossRoom.cy - CORR_W / 2,
        w: (right.x + 6) - (left.x + left.w - 6), h: CORR_W
      });
    } else {
      const top = bossRoom.cy < chestRoom.cy ? bossRoom : chestRoom;
      const bot = bossRoom.cy < chestRoom.cy ? chestRoom : bossRoom;
      dungeon.corridors.push({
        id: dungeon.corridors.length, aId: bossRoom.id, bId: newId, dir: 'v',
        x: bossRoom.cx - CORR_W / 2, y: top.y + top.h - 6,
        w: CORR_W, h: (bot.y + 6) - (top.y + top.h - 6)
      });
    }
    const createdCorr = dungeon.corridors[dungeon.corridors.length - 1];
    if (isCoopHost()) coopSend({ type: 'spawn_chest_room', chestRoom, corridor: createdCorr, dirLabel: pick[2] });
    return pick[2];
  }

  function finishBossRoomClear(room) {
    room.cleared = true; room.state = 'cleared'; dungeon.lockedRoomId = null; dungeon.bossDefeated = true;
    if (!player.downed) player.hp = player.maxHp;
    if (isCoopHost()) coopSend({ type: 'room_cleared', roomId: room.id, defeatedMiniboss: false, stealthCleared: false, isBoss: true, floorNum: currentFloor });
    if (currentFloor < 3) {
      persistActiveSlot();
      room.stairsOpen = true; SFX.upgrade(); showBanner(`${lord('boss').name}伏诛 · 登阶之路已开`, 2.2);
    } else {
      dungeon.stageCompleted = true;
      const chestDirLabel = spawnPostDemonChestRoom(room) || '旁';
      if (activeSlotIdx >= 0 && saveSlots[activeSlotIdx]) {
        const cleared = saveSlots[activeSlotIdx].clearedMountains || [];
        if (!cleared.includes(currentMountainIdx)) cleared.push(currentMountainIdx);
        saveSlots[activeSlotIdx].clearedMountains = cleared;
        persistActiveSlot();
      }
      SFX.upgrade();
      const nextMt = MOUNTAINS[currentMountainIdx + 1];
      showBanner(`${lord('demon').name}伏诛 · ${chestDirLabel}侧秘藏宝阁已启${nextMt ? ` · 解锁「${nextMt.name}」` : ''}！`, 2.8);
      btnLeaveStage.classList.remove('hidden');
    }
    updateHUD();
  }

  // =========================================================================
  // --- ASSASSIN & WARRIOR COMBAT LOGIC
  // =========================================================================
  // Share silhouettes, then tint the ink wash once per weapon and action.
  // Material, edge, signature and blade profile. Order matches the equipment atlas.
  const bladeStyles = [
    ['#f3f3ee','#ffffff','steel',1.10], ['#f3f3ee','#ffffff','steel',.94],
    ['#67c9fb','#e2feff','steel',1.10], ['#d38746','#ffe7ac','steel',1.10], ['#279774','#c2ffe4','steel',1.10],
    ['#ef5c25','#ffedb0','coal',1.12], ['#2088c9','#c5f8ff','spray',1.02], ['#ce9429','#fff3bb','brass',1.15],
    ['#d09844','#fff2c6','peaks',1.12], ['#ab1530','#ffc4a7','blood',1.03],
    ['#7368f5','#f0fdff','bolt',.97], ['#b87838','#ffdf98','rift',1.26],
    ['#ffaf1d','#ffffda','heaven',1.26], ['#171c27','#ffd069','dragon',1.32],
    ['#f3f3ee','#ffffff','steel',.62], ['#f3f3ee','#ffffff','steel',.72],
    ['#61b4e3','#e9fcff','steel',.62], ['#48ce88','#eaffaa','steel',.62], ['#a466f9','#ffeaff','steel',.62],
    ['#ee6491','#fff1f6','bud',.66], ['#846ac9','#ece4ff','orchid',.70], ['#ffb831','#fffade','static',.59],
    ['#5e70a9','#e1faff','moon',.76], ['#df4a81','#ffebee','sakura',.64],
    ['#309b90','#cbfffe','gust',.61], ['#44316d','#c0a5ff','shadow',.74],
    ['#b10c23','#ffbb63','inferno',.90], ['#9d53ff','#fff5ff','storm',.81]
  ];
  const bladeMaterials = new Map([...GS_ALL_IDS,...KT_ALL_IDS].map((id,i)=>{
    const [ink,edge,theme,width]=bladeStyles[i];
    return [id,{id,ink,edge,theme,width,star:Number(id[3]),heavy:i<14}];
  }));
  const effectDensity=()=>settings.vfxQuality==='low' ? .32:settings.vfxQuality==='medium' ? .65:1;
  const bladeFrame=t=>Math.max(0,Math.min(23,Math.floor(24*t)));
  function swingPath(action,f){
    if(action==='spin')return -2.35+f/23*Math.PI*2.2;
    if(action==='combo3')return f<9?-1.5+3*f/8:1.5-3*Math.min(1,(f-9)/8);
    const cut=Math.min(1,Math.max(0,(f-6)/9));
    return -1.43+2.98*(1-Math.pow(1-cut,1.8));
  }
  // Rasterize only the requested pose. Reuse two scratch surfaces instead of keeping thousands of textures.
  const bladeSurfaces=new Map();
  function paintBladeFrame(material,action,frame,half) {
    const {ink,edge,theme,width,star,heavy}=material;
    const density=effectDensity(), rich=star===5, size=rich?768:512;
    if(!bladeSurfaces.has(size)){
      const surface=document.createElement('canvas');
      surface.width=surface.height=size;
      bladeSurfaces.set(size,surface.getContext('2d'));
    }
    const g=bladeSurfaces.get(size), tau=2*Math.PI, t=frame/24;
    g.setTransform(size/256,0,0,size/256,size/2,size/2);
    g.clearRect(-128,-128,256,256);
    const spin=action==='spin', guard=action==='block', charge=action==='charge';
    const thrust=action==='iaido', cross=action==='combo3', loop=guard||charge;
    const phase=t*tau, pulse=Math.sin(phase);
    const end=spin?23:cross?17:15;
    const dir=(cross&&frame>8)||(charge&&!heavy)?-1:1;
    const sweep=!loop&&!spin&&!thrust;
    const swing=sweep?Math.max(-1,Math.min(1,swingPath(action,Math.min(end,frame))/1.5)):0;
    const head=sweep?swing*half:spin?-Math.PI/2+tau*frame/23:charge?phase*(heavy?1:-1):guard?1.25+.07*Math.cos(phase):0;
    // A rolling trail follows the leading edge. It never outlines the entire hit area.
    const arc=charge?2.62:guard?2.5:spin?Math.min(2.65,.5+t*9):
      Math.max(.035,Math.min(half*1.68,half+dir*head)*(1-.82*Math.max(0,(frame-end)/(24-end))));
    const radius=guard?94+3*pulse:charge?91+6*pulse:98+7*Math.sin(t*Math.PI);
    const breadth=width*(loop?9:heavy?19:27)*(loop?1+.16*pulse:.48+.7*Math.sin(t*Math.PI));
    const rand=i=>{const x=Math.sin(78.23*i+3.17)*4367.19;return x-Math.floor(x)};
    const polar=(a,r)=>[Math.cos(a)*r,Math.sin(a)*r];
    function poly(points,c,a=1){
      g.globalAlpha=a;g.fillStyle=c;g.beginPath();g.moveTo(...points[0]);
      for(let i=1;i<points.length;i++)g.lineTo(...points[i]);
      g.closePath();g.fill();
    }
    function dot(x,y,r,c,a=1){
      g.globalAlpha=a;g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,tau);g.fill();
    }
    function line(points,c,w,a=1){
      g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(...points[0]);
      for(let i=1;i<points.length;i++)g.lineTo(...points[i]);
      g.stroke();
    }
    // Sample the trail from its tip towards the receding edge.
    function point(q,d=0,shift=0){
      if(thrust)return [Math.min(119,-90+t*640)-q*Math.min(232,38+t*630),d+shift*40+8*Math.sin(q*3.14)*(1-t)];
      const trailAngle=head-dir*q*arc+shift;
      return polar(trailAngle,radius+d-(sweep?9*q*q:0));
    }
    function ribbon(off,w,c,a,shift=0,length=1){
      const outer=[],inner=[];
      for(let i=0;i<=60;i++){
        const q=i/60, k=Math.pow(Math.sin(Math.PI*q),.63)*(1.32-.64*q);
        outer.push(point(q*length,off+w*k*.2,shift));
        inner.push(point(q*length,off-w*k*.8,shift));
      }
      poly(outer.concat(inner.reverse()),c,a);
    }
    function bolt(q,span,offset,color,power){
      const points=[];
      for(let j=0;j<=12;j++)points.push(point(q+j*span/12,offset+(rand(j*13+frame+q)-.5)*power));
      line(points,color,3,.86);line(points,'#fffaff',1.1);
      if(rich)line([points[6],point(q+span*.6,offset-11),point(q+span*.8,offset-9),point(q+span*.9,offset-22)],'#efbaff',1.3);
    }
    function petal(x,y,a,s,c){
      g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);
      poly([[-5,0],[-1,-3],[4,-3],[6,-1],[4,0],[6,1],[4,3],[0,3]],c);
      poly([[-5,0],[4,0],[5,2],[1,3]],'#fff5df',.75);g.restore();
    }
    if(cross){
      // The third combo cuts back through the first diagonal.
      for(let j=0;j<2;j++){
        const q=(frame-j*8)/10;
        if(q<0||q>1.5)continue;
        const x=16+76*Math.min(1,q), sy=j?-1:1, y=sy*(x-54)*1.44;
        const mx=(x+16)/2, my=(y-55*sy)/2;
        poly([[16,-55*sy],[mx,my+5],[x,y],[mx,my-5]],ink,Math.max(0,1-q*.6));
        line([[16,-55*sy],[x,y]],edge,2,Math.max(0,1-q*.6));
      }
    }
    if(charge)ribbon(0,breadth,ink,.84,Math.PI);
    if(spin)ribbon(-19,breadth*.48,ink,.64,-.14,.75);
    if(rich && density>.5) {
      const light=theme==='inferno'?'#ff3812':theme==='dragon'?'#ffc440':ink;
      for(let i=0;i<34*density;i++){
        const q=(t*.58+rand(i+12))%1,d=rand(i)*44-28;
        const r=rand(i+7)*.9+.5;
        line([point(q,d),point(q*.93,d+1)],i%3?edge:light,r,.8);
      }
      ribbon(-4,breadth*2.25,ink,.17);
      ribbon(3,breadth*1.5,edge,.18);
      ribbon(-21,breadth*.4,ink,.72,-dir*.13,.83);
    }
    // Dry brush strokes in the same pixel grid as the pose sheets. The stroke leads
    // on the outer edge, breaks into streaks inside, then narrows during recovery.
    if(!loop&&!spin&&!thrust){
      const grain=star===5?1.5:1.85;
      const body=star===1?'#fff2ce':ink,glint=star===1?'#fffae7':edge;
      const snap=v=>Math.round(v/grain)*grain;
      for(let j=0;j<=165;j++){
        const q=j/165, taper=Math.sin(q*Math.PI)**.84*(1.26-.53*q);
        const bristle=rand(Math.floor(j/4)+frame*.14);
        const thickness=breadth*taper*(.92+.16*bristle);
        const mark=(d,col,alpha)=>{
          const [x,y]=point(q,d);
          g.fillStyle=col;g.globalAlpha=alpha;
          g.fillRect(snap(x),snap(y),grain+.32,grain+.32);
        };
        for(let d=0;d<thickness;d+=1.25){
          mark(2-d,d<thickness*.22?glint:body,1);
        }
        if(bristle>.22&&taper>.18)mark(-thickness-1,glint,.75);
        if(bristle>.44&&taper>.3)mark(4,glint,.65);
      }
    }else{
      ribbon(0,breadth+2,'#342330',.64);
      ribbon(0,breadth,star===1?'#fff2ce':ink,.96);
      ribbon(1,breadth*.29,edge,1);
    }
    if(star>=3) {
      const count=Math.ceil((rich?32:star===4?10:4)*density);
      for(let i=0;i<count;i++){
        const q=(rand(i)+t)%1, a=q*tau+i;
        const [x,y]=point(q,(rand(i+3)-.57)*(rich?42:star===4?35:23));
        const s=(.3+Math.sin(q*Math.PI))*(.54+rand(i+9)*.5);
        if(['sakura','storm','bud','orchid'].includes(theme))petal(x,y,a,s*(rich?1:theme==='sakura' ? .95:.62),theme==='orchid'?ink:'#ff76ad');
        else if(theme==='blood'||theme==='spray'||theme==='dragon')dot(x,y,s*(rich?2.6:1.65),ink);
        else if(theme==='heaven'||theme==='peaks'||theme==='brass'){
          g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);
          poly([[-4,1],[-2,-4],[3,-3],[4,1],[0,4]],theme==='brass'?ink:'#593921');
          poly([[-4,1],[-2,-4],[3,-3],[1,0]],'#ffc34b');line([[-2,-4],[3,-3],[4,1]],edge,1);g.restore();
        }else line([[x,y],point(q*.95,(rand(i+3)-.57)*(rich?42:22))],i%2?ink:edge,1.5);
      }
    }
    if(star===3&&theme==='coal'){
      for(let i=0;i<3;i++){
        const q=(t+i/3)%1;
        dot(...point(q,4+q*7),1.65-q,ink);
        dot(...point(q,4+q*7),.76,edge);
      }
    }
    switch(theme){
      case 'static':bolt(.16,.13,-4,ink,5);break;
      case 'bolt':bolt(.02,.69,-9,ink,14);break;
      case 'peaks':case 'rift':
        for(let j=0;j<4;j++){
          const q=j*.18+.06;
          poly([point(q,-4),point(q+.065,theme==='rift'?-25:-19),point(q+.17,-7)],ink,.79);
          line([point(q,-4),point(q+.065,-19),point(q+.09,-10)],edge,1.3);
        }
        if(theme==='rift')ribbon(-15,4,'#291c28',.93);break;
      case 'blood':case 'shadow':case 'gust':case 'moon':
        ribbon(theme==='moon'?7:-12,theme==='shadow'?8:4,theme==='blood'?'#630c26':ink,.8,.22,.82);
        if(theme==='gust'||theme==='shadow')ribbon(-19,3,edge,.74,.34,.61);
        if(theme==='moon'){const [x,y]=point(.3,-17);dot(x,y,7,edge);dot(x+2,y-2,6,ink);}
        break;
      case 'storm':
        bolt(.03,.84,-5,'#8035e6',18);
        if(density>.5)bolt(.18,.54,7,'#e898ff',13);
        for(let j=0;j<5;j++)petal(...point(.19,-8),phase+j*tau/5,1.55,'#fb67b1');
        dot(...point(.19,-8),3,'#fff9b3');break;
      case 'inferno':
        for(let j=0;j<Math.ceil(19*density);j++){
          const q=j/(20*density),h=15+15*rand(j)+6*Math.sin(phase*2+j);
          poly([point(q,2),point(q+.05,-h*.5),point(q+.015,-h*.67),point(q+.12,-h),point(q+.09,-8),point(q+.15,1)],'#180f1a');
          poly([point(q,-2),point(q+.055,-6),point(q+.082,-h*.8),point(q+.086,-11),point(q+.13,-3)],j%2?'#e32722':'#8f0b22');
        }
        ribbon(1,4,'#ff641b',1);ribbon(2,1.5,edge,1);break;
      case 'heaven':
        for(let i=0;i<Math.ceil(15*density);i++){
          const q=(i/(15*density)+t*.2)%.92;
          poly([point(q,0),point(q+.028,-(21+rand(i)*39)),point(q+.042,-5)],i%3?ink:edge,.86);
        }
        for(const q of [.14,.44,.71]){
          const [x,y]=point(q,-4),s=9+5*Math.sin(phase+q*8);
          poly([[x-s,y],[x-2,y-2],[x,y-s*1.42],[x+2,y-2],[x+s,y],[x+2,y+2],[x,y+s*1.42],[x-2,y+2]],'#fffce1');
        }
        ribbon(2,3,'#ffffff',1);break;
      case 'dragon':{
        const [sx,sy]=point(.51,-34);
        dot(sx,sy,14,edge);dot(sx-2,sy,13,'#1c1920');
        const spine=q=>point(q,-10+Math.sin(phase+q*11)*6);
        const back=Array.from({length:35},(_,i)=>spine(.12+i*.022));
        line(back,edge,13);line(back,ink,10);
        for(let i=0;i<14;i++){
          const q=.14+i*.05;
          line([spine(q),point(q+.02,-5+Math.sin(phase+q*11)*6),spine(q+.045)],'#c58c48',1.4);
        }
        g.save();g.translate(...spine(.12));g.rotate(thrust?0:head-dir*.12*arc+dir*Math.PI/2);g.scale(1.18,1.18);
        const jaw=[[-22,-14],[-6,-10],[-13,-17],[4,-9],[9,-4],[19,-5],[22,1],[12,4],[5,3],[16,8],[4,9],[-6,5],[-20,9],[-12,2],[-24,-4],[-9,-5]];
        poly(jaw,ink);line(jaw,edge,1.5);
        poly([[-2,-6],[8,-3],[3,0]],'#fff2a3');
        line([[13,-3],[20,-10],[11,-16],[0,-15],[-9,-22]],edge,1.2);
        line([[10,4],[10,7],[7,4]],edge,1.3);g.restore();break;
      }
    }
    g.globalAlpha=1;
    return g.canvas;
  }
  const pixelInk=document.createElement('canvas');
  pixelInk.width=pixelInk.height=160;
  const pixelBrush=pixelInk.getContext('2d');
  function drawBlade(id,action,f,x,y,w,h,opacity=1,half) {
    const material=bladeMaterials.get(id)||bladeMaterials.get(GS_ALL_IDS[0]);
    const tex=paintBladeFrame(material,action,f,half);
    pixelBrush.clearRect(0,0,160,160);
    pixelBrush.imageSmoothingEnabled=false;
    pixelBrush.drawImage(tex,0,0,160,160);
    ctx.save();ctx.imageSmoothingEnabled=false;
    ctx.globalAlpha*=opacity;ctx.drawImage(pixelInk,x,y,w,h);ctx.restore();
  }
  // Hit testing and painting consume the same immutable world coordinates.
  const disk=(o,r,inner=0)=>({x:o.x,y:o.y,r,inner});
  const sector=(o,a,r,half)=>({...disk(o,r),a,half});
  const lane=(o,end,r)=>({...disk(o,r),end:{x:end.x,y:end.y}});
  function inZone(z,p,pad=0){
    if(z.end)return pointSeg(z,z.end,p)<=z.r+pad;
    const d=distance(z,p);
    if(d>z.r+pad||d+pad<z.inner)return false;
    if(z.half==null)return true;
    const delta=Math.abs(normalizeAngle(direction(z,p)-z.a));
    if(delta<=z.half)return true;
    return pad>0&&pointSeg(z,at(z,z.a+Math.sign(normalizeAngle(direction(z,p)-z.a))*z.half,z.r),p)<=pad;
  }
  function traceZone(z){
    ctx.beginPath();
    if(z.end){
      const a=direction(z,z.end);
      ctx.arc(z.end.x,z.end.y,z.r,a-Math.PI/2,a+Math.PI/2);
      ctx.arc(z.x,z.y,z.r,a+Math.PI/2,a+Math.PI*1.5);
    }else if(z.half!=null){
      ctx.moveTo(z.x,z.y);
      ctx.arc(z.x,z.y,z.r,z.a-z.half,z.a+z.half);
    }else{
      ctx.arc(z.x,z.y,z.r,0,2*Math.PI);
      if(z.inner){ctx.moveTo(z.x+z.inner,z.y);ctx.arc(z.x,z.y,z.inner,0,2*Math.PI,true)}
    }
    ctx.closePath();
  }
  function edgeZone(z,color,opacity,fill=.1){
    ctx.save();traceZone(z);
    ctx.fillStyle=color;ctx.globalAlpha*=opacity;
    if(fill){ctx.save();ctx.globalAlpha*=fill;ctx.fill();ctx.restore()}
    ctx.lineWidth=1.6;ctx.strokeStyle=color;ctx.stroke();ctx.restore();
  }

  function drawWeaponTrail(v,frame,alpha){
    const {size:r,x,y,angle:a,action}=v,dash=action==='iaido';
    const z=dash?lane(at(v,a,-v.len/2),at(v,a,v.len/2),v.hitW):action==='spin'?disk(v,r):sector(v,a,r,v.half??1.15);
    // Invisible clipping only. All visible pixels belong to the weapon material.
    traceZone(z);ctx.clip();
    ctx.translate(x,y);ctx.rotate(a);
    const diameter=256*r/(98+7*Math.sin(Math.PI*frame/24));
    const w=dash?(v.len+r*2)*1.12:diameter,h=dash?r*2:diameter;
    const opacity=Math.min(1,alpha*3.5);
    drawBlade(v.weaponId,action,frame,-w/2,-h/2,w,h,opacity,z.half??Math.PI);
    if(dash){
      const material=bladeMaterials.get(v.weaponId);
      const pen=inkBrush(ctx,1.65),phase=frame/23;
      ctx.globalAlpha=opacity*.8;
      for(let i=0;i<Math.ceil(9*effectDensity());i++){
        const q=(phase*1.6+i*.381)%1;
        const sx=(v.len+r)*(q-.5),sy=(i%2?1:-1)*r*(.32+.62*((i*7)%9)/8);
        pen.line(sx-r*.42,sy*.82,sx,sy,material?.edge||ivory);
      }
    }
  }
  function spawnWeaponActionVfx(action, x, y, angle, hitRadius = 90, dur = 0.24, flipY = false, extra = null) {
    const wId = player ? (player.equippedWeaponId || DEFAULT_WEAPON_ID[player.classId]) : 'gs_1_xuantie';
    // Keep combat cooldowns independent of the presentation timeline.
    dur=Math.max(.4,dur);
    if(player)player.weaponSwingAnim=dur;
    const v = { type: 'weaponArtVfx', weaponId: wId, action, x, y, angle, size: hitRadius, flipY: !!flipY, life: dur, maxLife: dur, ...(extra || {}) };
    vfx.push(v);
    if(player)player.activeCut=v;
    if (isCoopLive()) coopSend({ type: 'p_vfx', fromId: coop.myId, kind: 'weaponArtVfx', weaponId: wId, action, x: Math.round(x), y: Math.round(y), angle: +(angle || 0).toFixed(2), half:v.half,size: hitRadius, flipY: !!flipY, life: dur, len: extra && extra.len ? Math.round(extra.len) : 0, hitW: extra && extra.hitW ? Math.round(extra.hitW) : 0 });
  }

  function startAssassinPress() { if (!player || actionLocked() || player.downed || player.classId !== 'assassin' || state !== 'playing') return; initAudio(); assassinHold = true; assassinHoldTime = 0; }
  function releaseAssassinPress() {
    if (!assassinHold || !player || player.classId !== 'assassin' || state !== 'playing') { resetAllWeaponHolds(); return; }
    const wasSheathed = player.isSheathed, chargeSec = player.sheathTime;
    resetAllWeaponHolds();
    if(!wasSheathed&&flashNeed()>0) executeAssassinBasicCombo(player.aimAngle);

    else if (chargeSec < flashNeed()) executeAssassinPartialDraw(player.aimAngle, chargeSec);
    else executeAssassinIaidoFlash(player.aimAngle, chargeSec, { isFreeFlash: false, dmgScale: 1, chain: 0 });
  }

  function executeAssassinBasicCombo(angle, ignoreCd = false, extraChain = 0) {
    if (!ignoreCd && player.fireCd > 0) return;
    const autoTarget = control.auto && findNearestEnemy(player.x, player.y, 400);
    if (autoTarget) { angle = Math.atan2(autoTarget.y - player.y, autoTarget.x - player.x); player.aimAngle = angle; }
    player.fireCd = 1/(player.fireRate*player.atkSpdMult*(player.kit.fury?1.25:1));
    player.weaponSwingAnim = 0.22; player.swingDir *= -1; player.comboStep = (player.comboStep + 1) % 3;

    SFX.slash();
    const wDef = getEquippedWeapon(player);
    const radius = ASSASSIN_SLASH_RADIUS * player.reachMult;
    const arc = player.comboStep === 2 ? 2.15 : 1.72;
    const cols = [wDef.vfx || '#be185d', wDef.vfx2 || '#7e22ce', '#d97706'];
    const cCol = cols[player.comboStep];

    const comboActs = ['combo1', 'combo2', 'combo3'];
    const cAct = comboActs[player.comboStep];
    const zone=sector(player,angle,radius,arc*.58);hitBoxes(zone);
    spawnWeaponActionVfx(cAct, player.x, player.y, angle, radius, player.comboStep === 2 ? 0.32 : 0.28, player.comboStep === 1,{half:zone.half});

    for (let j = enemies.length - 1; j >= 0; j--) {
      const e=enemies[j];
      if(inZone(zone,e,e.r)){
        dealDamage(e,player.dmgBase,Math.cos(angle)*120,Math.sin(angle)*120,true,cCol);
        if(state==='execute')return;
      }
    }
    copySlash(angle,radius,arc);
if(player.kit.twin){player.kit.twin=0;later(.13,()=>area(2,player,angle+Math.PI,radius,1,1.38))}
  }

  function executeAssassinPartialDraw(angle, chargeSec) {
    if (player.fireCd > 0) return;
    player.fireCd = 1 / (player.fireRate * player.atkSpdMult * (player.kit.fury ? 1.25 : 1));
    SFX.katanaDraw(); addShake(4); player.weaponSwingAnim = 0.28; player.swingDir *= -1;
    const wDef = getEquippedWeapon(player);
    const radius = ASSASSIN_SLASH_RADIUS * player.reachMult;
    const zone=sector(player,angle,radius,1.02);hitBoxes(zone);
    spawnWeaponActionVfx('combo1', player.x, player.y, angle, radius, 0.28, player.swingDir < 0,{half:zone.half});
    const ratio = Math.min(1, Math.max(0, chargeSec / Math.max(.01, flashNeed())));
    const mult = 0.90 + ratio * 0.25;
    for (let j = enemies.length - 1; j >= 0; j--) {
      const e=enemies[j];
      if(inZone(zone,e,e.r)){
        dealDamage(e, player.dmgBase * mult, Math.cos(angle) * 180, Math.sin(angle) * 180, true, wDef.vfx || '#7e22ce', false, player.x, player.y);
        if (state === 'execute') return;
      }
    }
  }

  function executeAssassinIaidoFlash(angle, chargeSec, opts = {}) {
    SFX.katanaDraw(); SFX.slash();
const k=player.kit;
if(k.breath<25){showStatus('影息不足 · 需25');return executeAssassinPartialDraw(angle,.79)}
k.breath-=25;
const extraSec=Math.min(2,Math.max(0,chargeSec-.8));
const lvBonus=Math.min(.35,Math.max(0,((player.level||1)-1)/39)*.35);
const baseFlashDmg=player.dmgBase*(1.55+lvBonus+extraSec*(.75+lvBonus*.6));
player.fireCd = Math.max(player.fireCd, 0.45 / Math.max(0.5, player.atkSpdMult));
signalLesson('charge');
    const rawDist = opts.trackDist ? Math.max(205 + extraSec * 115, opts.trackDist) : (205 + extraSec * 115);
    const ox = player.x, oy = player.y;
    const clamped = clampDashToWalkable(ox, oy, ox + Math.cos(angle) * rawDist, oy + Math.sin(angle) * rawDist, player.r);
    const nx = clamped.x, ny = clamped.y, actualDist = Math.hypot(nx - ox, ny - oy);

    player.x = nx; player.y = ny; player.invuln = Math.max(player.invuln, 0.55); player.weaponSwingAnim = 0.34;
    addShake(Math.min(14, 7 + extraSec * 1.8));
    const start={x:ox,y:oy},end={x:nx,y:ny};
    const hitWidth = 52 + getWeaponVisualTier() * 8;
    spawnWeaponActionVfx('iaido', (ox + nx) * 0.5, (oy + ny) * 0.5, angle, hitWidth, 0.36, false, { len: actualDist, hitW: hitWidth });
    const zone=lane(start,end,hitWidth);hitBoxes(zone);
copySlash(angle,actualDist,hitWidth,1,baseFlashDmg/player.dmgBase);
    const hitTargets=enemies.filter(e=>inZone(zone,e,e.r)).reverse();
    for(const e of hitTargets){
      weightedHit(e,40);
      dealDamage(e,baseFlashDmg,Math.cos(angle)*200,Math.sin(angle)*200,true,'#b45309',false,nx,ny);
      if(state==='execute')return;
    }
  }

  function getWarriorDefHalfArc() {
return player.kit.fort?Math.PI*.56:Math.PI/3;

  }
  function getWarriorParryWin() {
return player.kit.fort?.32:.20;

  }
  function getWarriorDefCd() { return 0.35; }
  function getWarriorDefMaxDur() { return 3.0; }
  function getWarriorBasicRadius(p = player) { return 10 + (22 + (p ? Math.min(4, getWeaponVisualTier(p.weaponTier)) * 1.5 : 0)) * PX_PER_UNIT * (p && p.reachMult ? p.reachMult : 1); }
  function getWarriorSpinRadius(p=player){return 10+(20+getWeaponVisualTier(p.weaponTier)*2)*PX_PER_UNIT*p.reachMult;}

  function startWarriorAtkPress() {
    if(player?.classId==='lancer')return startSpear();
    if (!player || actionLocked() || player.downed || player.classId !== 'warrior' || state !== 'playing') return;
    initAudio();
    if(player.isBlocking)releaseWarriorDefPress();
    warriorAtkHold = true; warriorAtkHoldTime = 0;
  }
  function releaseWarriorAtkPress() {
    if(player?.classId==='lancer')return releaseSpear();
    if (!warriorAtkHold || !player || player.classId !== 'warrior' || state !== 'playing') {
      warriorAtkHold = false; warriorAtkHoldTime = 0;
      if (player) { player.isWarriorCharging = false; player.warriorChargeTime = 0; player.warriorChargeNotified = false; }
      updateWarriorBtnsUI(); return;
    }
    const wasCharging = player.isWarriorCharging, chargeSec = player.warriorChargeTime;
    warriorAtkHold = false; warriorAtkHoldTime = 0; player.isWarriorCharging = false; player.warriorChargeTime = 0; player.warriorChargeNotified = false;
    updateWarriorBtnsUI();
    if (wasCharging && chargeSec >= spinNeed()) executeWarriorSpinAttack(player.aimAngle, 1.0, '蓄力·重劈');
    else executeWarriorBasicCleave(player.aimAngle, wasCharging && chargeSec >= 0.35, false, false);
  }

  function executeWarriorBasicCleave(angle, empowered = false, fromShield = false, isBonusHit = false) {
    if (!isBonusHit && (player.fireCd > 0 || player.warriorSpinTimer > 0)) return;
    const autoTarget = control.auto && findNearestEnemy(player.x, player.y, 400);
    if (autoTarget) { angle = Math.atan2(autoTarget.y - player.y, autoTarget.x - player.x); if (!fromShield) player.aimAngle = angle; }
    player.fireCd = 1/(player.fireRate*player.atkSpdMult*(player.kit.fury?1.30:1));

    player.weaponSwingAnim = 0.24; player.swingDir *= -1; SFX.heavySwing();
player.kit.loud=elapsedTime+.16;
const k=player.kit;k.stance='攻';
const step=k.fury?k.heavyChain++%4:0,bonus=k.fury?[1.15,1.3,1.4,1.75][step]:1;
const radius=(getWarriorBasicRadius()+(empowered?2*PX_PER_UNIT:0))*(k.fury?1.2:1);
if(k.fury){poseArt([8,11,34,14][step],angle,.32);stroke([13,2,34,14][step],player,angle,radius,.32,step+1)}
    const wDef = getEquippedWeapon(player), vTier = getWeaponVisualTier(), arc = 2.05 + Math.min(3, vTier) * 0.08;
    const col = fromShield ? '#6d28d9' : (isBonusHit ? (wDef.vfx2 || '#b45309') : (wDef.vfx || '#1c1917'));
    const zone=sector(player,angle,radius,step===2?Math.PI:arc*.56);hitBoxes(zone);
    spawnWeaponActionVfx('basic', player.x, player.y, angle, radius, 0.28, player.swingDir < 0,{half:zone.half});

    let hitCount=0;
    for (let j = enemies.length - 1; j >= 0; j--) {
      const e=enemies[j];
      if(inZone(zone,e,e.r)){
        if(!hitCount++){
gainWill(8);
        }
        if(empowered||bonus>1)weightedHit(e,24);
        dealDamage(e,(player.dmgBase+2)*(empowered?1.35:1)*bonus,Math.cos(angle)*240,Math.sin(angle)*240,true,col);

        if (state === 'execute') return;
      }
    }
  }

  function executeWarriorSpinAttack(angle, dmgBonusMult = 1.0, label = '蓄力·重劈') {

    const spinDur=.48,k=player.kit;
k.strongSpin=k.will>=150;k.spinGain=false;k.stance='攻';signalLesson('charge');
    if(k.strongSpin){k.will=0;dmgBonusMult*=1.6;stroke(9,player,0,getWarriorSpinRadius(),.46,1)}
    player.warriorSpinTotal = spinDur; player.warriorSpinTimer = spinDur; player.warriorSpinHitsDone = 0;
    player.warriorSpinStartAngle = angle; player.warriorSpinDmgMult = dmgBonusMult;
    player.fireCd = Math.max(player.fireCd, spinDur - 0.02);
    SFX.heavySwing(); SFX.slash(); addShake(6);
    player.spinOrigin = castPoint(player);
    player.spinOrigin.reach=getWarriorSpinRadius();
player.kit.loud=elapsedTime+.36;
    spawnWeaponActionVfx('spin', player.x, player.y, angle, getWarriorSpinRadius(), spinDur);
  }

  function triggerWarriorSpinHit(hitIndex) {
    const origin=player.spinOrigin, rad = origin.reach, aimAng = player.warriorSpinStartAngle;
    SFX.heavySwing(); addShake(5);
    const zone=sector(origin,aimAng+Math.PI*hitIndex,rad,hitIndex===2?Math.PI:Math.PI/2);hitBoxes(zone);

    let hitCount = 0;
    for (let j = enemies.length - 1; j >= 0; j--) {
      const e = enemies[j], dx = e.x - origin.x, dy = e.y - origin.y;
      if(inZone(zone,e,e.r)){
        hitCount++;
        const ang=Math.atan2(dy,dx);
        if(!player.kit.spinGain){gainWill(15);player.kit.spinGain=true}
        weightedHit(e,player.kit.strongSpin?50:29);
        dealDamage(e,player.dmgBase*1.55*player.warriorSpinDmgMult+2,Math.cos(ang)*230,Math.sin(ang)*230,true,'#d97706',false,origin.x,origin.y);

        if (state === 'execute') return;
      }
    }
  }

  function startWarriorDefPress() {
    if(player?.classId==='lancer')return recoilSpear();
    if (!player || actionLocked() || player.downed || player.classId !== 'warrior' || state !== 'playing') return;
if(player.kit.fury){showStatus('霸王卸甲 · 无法举盾');return}
    initAudio(); if (player.blockCd > 0 || player.warriorSpinTimer > 0) return;
    warriorAtkHold = false; warriorAtkHoldTime = 0; player.isWarriorCharging = false; player.warriorChargeTime = 0;
    warriorDefHold = true; player.isBlocking = true; player.blockTime = 0;
player.kit.stance='守';
    SFX.block(); vfx.push({ type: 'ring', x: player.x, y: player.y, r: 10, maxR: 42, color: '#d97706', life: 0.2, maxLife: 0.2, lineW: 2.5 });
    updateWarriorBtnsUI();
  }
  function releaseWarriorDefPress() {
    warriorDefHold = false; warriorDefDrag.pointerId = null; warriorDefDrag.active = false;
    btnWarriorDef.classList.remove('dragging'); btnWarriorDef.style.transform = '';
    if (player && player.isBlocking) {
      player.isBlocking = false; player.blockTime = 0; player.blockCd = Math.max(player.blockCd, getWarriorDefCd());

    }
    updateWarriorBtnsUI();
  }

  function shieldRiposte() {
    const origin = castPoint(player);
    const zone = sector(origin, player.aimAngle, 150, Math.PI/3);
    const fx = { type: 'shieldRiposte', x: zone.x, y: zone.y, angle: zone.a,
      radius: zone.r, arc: zone.half * 2, life: 0.32, maxLife: 0.32 };
    vfx.push(fx);
    sendCoopVfx(fx);
    const targets = arcFoes(origin, zone.a, zone.r, zone.half);
    const damage = player.dmgBase * 1.55;
    hitBoxes(zone);
    for (const e of targets) {
      weightedHit(e,42);dealDamage(e, damage, 0, 0, true, '#bf792b', false, origin.x, origin.y);
      if (state !== 'playing') break;
    }
  }

  function hurtPlayer(rawDmg, srcX = null, srcY = null, attacker = null, sourceId = null) {
    if(atHome()&&!(attacker?.dummy&&sourceId==='training'&&practicing()))return false;
const dodge=player.kit;
if(!player.downed&&state==='playing'){
 if(dodge.evade&&player.classId==='assassin'){dodge.evade=0;leaveEcho();refill(16);SFX.parry()}
 if(dodge.glide||dodge.wheel>1.3){preciseStep();return false}
}
    if(player.kit?.flight&&/_(court|slam)$/.test(sourceId))return false;
    if (player.downed || player.invuln > 0 || state !== 'playing') return false;
    const srcKey = sourceId !== null ? sourceId : (attacker && attacker.uid ? attacker.uid : null);
    if (srcKey !== null && player.hitInvulnByEnemy[srcKey] > 0) return false;

    let guardMult = 1;
    if (player.classId === 'warrior' && player.isBlocking && srcX !== null && srcY !== null) {
      if (Math.abs(normalizeAngle(Math.atan2(srcY - player.y, srcX - player.x) - player.aimAngle)) <= getWarriorDefHalfArc()) {
        const parryWin = getWarriorParryWin();
        player.blockFlashTimer = 0.22;

        if (player.blockTime <= parryWin) {
          player.blockTime = Math.max(player.blockTime, parryWin + 0.01);
          SFX.parry(); addShake(6); player.invuln = Math.max(player.invuln, 0.42);
          guardStrike(true);shieldRiposte();
if(player.kit.fort)area(35,player,0,155,1.1);

          if (attacker && attacker.hp > 0) {
            const pushAng = Math.atan2(attacker.y - player.y, attacker.x - player.x);
            const c = clampDashToWalkable(attacker.x, attacker.y, attacker.x + Math.cos(pushAng) * 90, attacker.y + Math.sin(pushAng) * 90, attacker.r, attacker.roomId);
            if(!attacker.dummy&&!major(attacker)){attacker.x=c.x;attacker.y=c.y;ailment(attacker,"stun",.9);}
          }

          return false;
        } else { guardStrike(false);guardMult = 0.50; SFX.block(); addFloatText(player.x, player.y - 26, '格挡 -50%', '#0284c7', 16); }
      }
    }

    if(counterStrike(srcX,srcY,attacker))return false;
    if(attacker?.dummy){addFloatText(player.x,player.y-33,'中招','#ffb780',16);return false}
    const kit=player.kit;
if(kit.peak!=null)guardMult*=.65;if(kit.fury)guardMult*=.8;
    if(kit.strongSpin&&player.warriorSpinTimer>0)guardMult*=.5;
    if(inMountain())guardMult*=.75;
    else if(strokes.some(f=>f.remote&&f.id===12&&!f.variant&&distance(f,player)<=160))guardMult*=.85;
if([...allies.values()].some(u=>!u.downed&&u.fort))guardMult*=.85;
    const sheathDr=player.isSheathed?.10:0;
    const defDR = player.defense > 0 ? (player.defense / (player.defense + 40)) : 0;
    let dmg = Math.max(1, Math.round(rawDmg * player.dmgTakenMult * guardMult * (1 - sheathDr) * (1 - defDR)));

    if (player.shieldHp > 0) {
if(kit.guard)kit.stored=(kit.stored||0)+Math.min(player.shieldHp,dmg);
      if (player.shieldHp >= dmg) {
        player.shieldHp = +(player.shieldHp - dmg).toFixed(1); player.invuln = Math.max(player.invuln, 0.42);
        if (srcKey !== null) player.hitInvulnByEnemy[srcKey] = 0.7;
        SFX.block(); addFloatText(player.x, player.y - 24, `护盾抵挡 ${dmg}`, '#15803d', 15); dmg = 0;
      } else { dmg = Math.max(1, Math.round(dmg - player.shieldHp)); player.shieldHp = 0; }
    }
if(dmg>0){gainWill(5);kit.lastFight=elapsedTime}
    if (dmg > 0) {
      player.hurtEnd=elapsedTime+.16; player.hp = Math.max(0, player.hp - dmg); player.invuln = Math.max(player.invuln, 0.45);
      if (srcKey !== null) player.hitInvulnByEnemy[srcKey] = 0.7;
      addShake(7); SFX.hurt(); addFloatText(player.x, player.y - 22, `-${dmg}`, '#b91c1c', 18); addParticles(player.x, player.y, '#b91c1c', 8, 150);

      // 5-Star Armor Thorns Affix (反伤比例, max 60%)
      if (player.thornsPct > 0 && attacker && attacker.hp > 0) {
        const refl = Math.max(1, Math.round(dmg * player.thornsPct));
        addFloatText(attacker.x, attacker.y - attacker.r - 12, `反伤 -${refl}`, '#e11d48', 15);
        addParticles(attacker.x, attacker.y, '#e11d48', 6, 140);
        dealDamage(attacker, refl, 0, 0, false, '#e11d48', false, player.x, player.y);
      }
    }
    if(teamBag&&player.hp<=0)dismissTeamBag();
    if (player.hp <= 0) {
      player.hp = 0; clearMoves(true);
      if (isCoopLive()) {
        player.downed = true;
        player.revivingAlly = false; player.revivingAllyId = null; player.reviveTimer = 0;
        resetAllWeaponHolds(); toggleStealth(false);
        SFX.hurt(); addShake(10);
        if (isAllPlayersDowned()) {
          coopSend({ type: 'team_wipe' });
          updateHUD(); triggerGameOver();
        } else {
          showBanner('重伤倒地 · 等待队友靠近救援（5秒）', 3.0);
          sendPlayerStateNow();
          updateHUD();
        }
      } else {
        updateHUD(); triggerGameOver();
      }
    }
    return true;
  }

  function resetAllWeaponHolds() {
    if(player?.kit){player.kit.gather=null;player.kit.manualAim=false;player.kit.nextThrust=null}
    assassinHold = false; assassinHoldTime = 0; warriorAtkHold = false; warriorAtkHoldTime = 0; warriorDefHold = false;
    warriorDefDrag.pointerId = null; warriorDefDrag.active = false; warriorAtkDrag.pointerId = null; warriorAtkDrag.active = false; assassinAtkDrag.pointerId = null; assassinAtkDrag.active = false;
    btnWarriorDef.classList.remove('dragging'); btnWarriorDef.style.transform = ''; btnWarriorAtk.style.transform = ''; btnAssassinAtk.style.transform = '';
    if (player) { player.isSheathed = false; player.sheathTime = 0; player.sheathMaxNotified = false; player.sheathRootNotified = false; player.isWarriorCharging = false; player.warriorChargeTime = 0; player.warriorChargeNotified = false; player.isBlocking = false; player.blockTime = 0; }
    updateWarriorBtnsUI(); updateAssassinBtnUI();
  }

  function toggleStealth(forceVal = null) {
    if (!player) return;
    if (player.downed && forceVal !== false) return;
    const before=player.isStealth;
    player.isStealth = forceVal !== null ? !!forceVal : !player.isStealth;
    if(before!==player.isStealth){
      player.cloakAt=elapsedTime;
      vfx.push({type:'veil',x:player.x,y:player.y,enter:player.isStealth,life:.46,maxLife:.46});
    }

    btnStealth.classList.toggle('active', player.isStealth);
    stealthVignette.classList.toggle('active', player.isStealth && state === 'playing');
    if (player.isStealth) SFX.sheathClick();
  }

  function updatePotionBtnUI() {
    if (!player || !btnPotion) return;
    const cnt = player.potions || 0;
    const cd = player.potionCd || 0;
    potionCountBadge.textContent = String(cnt);
    btnPotion.classList.toggle('empty', cnt <= 0);
    btnPotion.classList.toggle('on-cd', cnt > 0 && cd > 0);
    btnPotion.style.setProperty('--cd',(cnt&&cd>0?cd*12:0)+'deg');
    btnPotion.querySelector('.big-char').textContent=cnt&&cd>0?Math.ceil(cd)+'s':'血瓶';
    potionSubText.textContent = cd > 0 ? `冷却 ${Math.ceil(cd)}s` : '[R] 回30血';
  }

  function useBloodPotion() {
    if (!player || player.downed || state !== 'playing') return;
    initAudio();
    if ((player.potions || 0) <= 0) { SFX.block(); showStatus('无血瓶可用'); return; }
    if ((player.potionCd || 0) > 0) { SFX.block(); showStatus(`血瓶冷却中 ${Math.ceil(player.potionCd)}s`); return; }
    if (player.noHealTimer > 0) { SFX.block(); showStatus('禁疗中无法饮用'); return; }
    if (player.hp >= player.maxHp) { SFX.sheathClick(); showStatus('气血已满'); return; }
    player.potions--;
    player.potionCd = 30.0;
    const before = player.hp;
    player.hp = Math.min(player.maxHp, player.hp + 30);
    const healed = Math.max(1, Math.round(player.hp - before));
    SFX.spring();
    vfx.push({ type: 'ring', x: player.x, y: player.y, r: 10, maxR: 78, color: '#e38458', life: 0.42, maxLife: 0.42, lineW: 3.4 });
    addParticles(player.x, player.y, '#ffd381', 12, 160, { kind:'shard' });
    addFloatText(player.x, player.y - 30, `+${healed}`, '#15803d', 18);
    updatePotionBtnUI();
    updateHUD();
  }

  function syncClassControls() {
    const playing = state === 'playing' && !!player;
    const inDungeonVis = playing || state === 'boss_intro' || state === 'execute' || state === 'stealth_kill';
    hudTop.classList.toggle('hidden', !inDungeonVis);
    btnEquip.classList.toggle('hidden', !playing);
    btnStealth.classList.toggle('hidden', !playing);
    btnPotion.classList.toggle('hidden', !playing);
    if (playing) updatePotionBtnUI();
    stealthVignette.classList.toggle('active', !!(playing && player && player.isStealth));
    assassinControls.classList.toggle('hidden', !(playing && player.classId === 'assassin'));
    warriorControls.classList.toggle('hidden', !(playing && player.classId !== 'assassin'));
    if(playing&&player.classId!=='assassin'){
      const spear=player.classId==='lancer';
      for(const [b,id] of [[btnWarriorAtk,spear?26:18],[btnWarriorDef,spear?24:19]]){
        if(b.emblem!==id){b.emblem=id;b.querySelector('img')?.remove();b.insertAdjacentHTML('afterbegin',icon(id))}
      }
      updateWarriorBtnsUI();
    }
    if (!playing) btnInteract.classList.add('hidden');
    if (playing && dungeon && dungeon.stageCompleted) btnLeaveStage.classList.remove('hidden');
    else btnLeaveStage.classList.add('hidden');
    if (!inDungeonVis) bossHudBar.classList.add('hidden');
    showDeck(playing);
  }

  function updateWarriorBtnsUI() {
    if(player?.classId==='lancer')return spearButtons();
    if (!player || player.classId !== 'warrior') return;
    const isChg = player.isWarriorCharging, readySpin = isChg && player.warriorChargeTime >= spinNeed(), shieldAtkReady = false;
    btnWarriorAtk.classList.toggle('charging', isChg && !readySpin); btnWarriorAtk.classList.toggle('ready-spin', readySpin);
    if(isChg)btnWarriorAtk.style.setProperty('--gather',Math.min(1,player.warriorChargeTime/spinNeed())*360+'deg');
    btnWarriorAtk.querySelector('.big-char').textContent = shieldAtkReady ? '盾刺' : (readySpin ? '旋斩' : (isChg ? '蓄势' : '重劈'));
    btnWarriorAtk.querySelector('.sub-char').textContent = shieldAtkReady ? '盾击普攻' : (isChg ? (readySpin ? '松手释放' : `${player.warriorChargeTime.toFixed(1)}s/${spinNeed()}s`) : '点按/蓄力');
    const isParry = player.isBlocking && player.blockTime <= getWarriorParryWin();
    btnWarriorDef.classList.toggle('parrying', isParry); btnWarriorDef.classList.toggle('blocking', player.isBlocking && !isParry); btnWarriorDef.classList.toggle('cooldown', !player.isBlocking && player.blockCd > 0);
    if(player.isBlocking)btnWarriorDef.style.setProperty('--gather',Math.max(0,1-player.blockTime/getWarriorDefMaxDur())*360+'deg');
    btnWarriorDef.querySelector('.big-char').textContent = isParry ? '招架' : '举盾';
    btnWarriorDef.querySelector('.sub-char').textContent = player.isBlocking ? `${Math.max(0, getWarriorDefMaxDur() - player.blockTime).toFixed(1)}s` : (player.blockCd > 0 ? `冷却 ${player.blockCd.toFixed(1)}s` : '拖动防御');
  }
  function updateAssassinBtnUI() {
    if (!player || player.classId !== 'assassin') return;
    const isChg=player.isSheathed,ready=isChg&&player.sheathTime>=flashNeed();
    btnAssassinAtk.classList.toggle('charging', isChg && !ready); btnAssassinAtk.classList.toggle('ready-flash', ready);
    if(isChg)btnAssassinAtk.style.setProperty('--gather',Math.min(1,player.sheathTime/Math.max(.01,flashNeed()))*360+'deg');
    btnAssassinAtk.querySelector('.big-char').textContent = ready ? '一闪' : (isChg ? '收鞘' : '拔刀');
    btnAssassinAtk.querySelector('.sub-char').textContent = isChg ? (player.sheathTime >= 3.5 ? `定身 ${player.sheathTime.toFixed(1)}s` : `${player.sheathTime.toFixed(1)}s`) : '点按/长蓄';
  }

  // --- Real-Time Co-op State & World Sync ---
  function sendPlayerStateNow() {
    if (!isCoopLive() || !player || !dungeon) return;
    coopSend({
      type: 'p_state',
      yard:atHome(), fromId: coop.myId,
isQinggong:!!player.isQinggong,loud:player.kit.loud>elapsedTime,
      x: Math.round(player.x), y: Math.round(player.y),
      faceDir: player.faceDir||1, aimAngle: +(player.aimAngle || 0).toFixed(2),
      hp: Math.ceil(player.hp), maxHp: player.maxHp, shieldHp: Math.round(player.shieldHp || 0),
      classId: player.classId, level: player.level || 1,
      weaponId: player.equippedWeaponId,
      isStealth: !!player.isStealth, isBlocking: !!player.isBlocking, isSheathed: !!player.isSheathed,
      isWarriorCharging: !!player.isWarriorCharging, warriorChargeTime: player.warriorChargeTime||0,
      spear:player.classId==='lancer'?spearState(player):null,
fort:!!player.kit.fort,shroud:!!player.kit.shroud||player.kit.hold?.id===33,decoy:shadows(player.kit).find(c=>c.decoy),
      warriorSpinTimer: +(player.warriorSpinTimer || 0).toFixed(2),
      weaponSwingAnim: +(player.weaponSwingAnim || 0).toFixed(2),
      downed: !!player.downed,
      revivingAlly: !!player.revivingAlly,
      reviveTargetId: player.revivingAllyId || null,
      reviveProg: player.revivingAlly ? +(player.reviveTimer / 5.0).toFixed(3) : 0,
      roomId: dungeon.currentRoomId,
      curActualSpeed: Math.round(player.curActualSpeed || 0)
    });
  }

  function packWarning(tg){
    if(!tg)return null;
    const timer=+tg.timer.toFixed(3);
    if(tg.kind==='ordinary')return {kind:tg.kind,move:tg.move,angle:tg.angle,timer,maxTimer:tg.maxTimer};
    if(tg.kind!=='court')return {...tg,timer};
    if(tg.sent&&++tg.sent%8!==0)return {cast:tg.cast,timer};
    tg.sent=1;
    return {kind:tg.kind,cast:tg.cast,timer,maxTimer:tg.maxTimer,zones:tg.zones,label:tg.label,angle:tg.angle};
  }
  function changedRooms(){
    const changes=[];
    for(const r of dungeon.rooms){
      const stamp=[r.visited,r.peeked,r.cleared,r.state,r.remainingToSpawn,r.stairsOpen].join('/');
      if(r.sentRoom===stamp)continue;
      r.sentRoom=stamp;
      changes.push({id:r.id,visited:r.visited,peeked:r.peeked,cleared:r.cleared,state:r.state,
        remainingToSpawn:r.remainingToSpawn,stairsOpen:r.stairsOpen});
    }
    return changes;
  }
  function broadcastWorldSync() {
    if(atHome())return;
    if (!isCoopHost() || !dungeon) return;
    coopSend({
      type: 'world_sync',
      lockedRoomId: dungeon.lockedRoomId,
      bossDefeated: !!dungeon.bossDefeated,
      stageCompleted: !!dungeon.stageCompleted,
      trip:dungeon.trip,rooms:changedRooms(),
      enemies: enemies.filter(e => e.hp > 0).map(e => ({
        uid: e.uid, roomId: e.roomId, type: e.type, char: e.char,
        x: Math.round(e.x), y: Math.round(e.y), r: e.r,
        hp: Math.ceil(e.hp), maxHp: e.maxHp, shieldHp: Math.ceil(e.shieldHp || 0), maxShieldHp: e.maxShieldHp || 0,
        dmg: e.dmg, color: e.color, facingAngle: +(e.facingAngle || 0).toFixed(2), alerted: !!e.alerted,
        dashTimer: +(e.dashTimer || 0).toFixed(2), spawnGrace: +(e.spawnGrace || 0).toFixed(2),
        tg:packWarning(e.telegraph)
      })),
      eBullets: enemyBullets.map(b => ({ arrow:b.arrow,x: Math.round(b.x), y: Math.round(b.y), vx: Math.round(b.vx), vy: Math.round(b.vy), r: b.r, char: b.char, color: b.color, dmg: b.dmg, life: +b.life.toFixed(2), srcUid: b.srcUid }))
    });
  }

  function applyWorldSyncFromHost(msg) {
    if(atHome())return;
    if (!isCoopGuest() || !dungeon || !msg) return;
    if(msg.trip!=null&&msg.trip!==dungeon.trip)return;
    const prevLocked = dungeon.lockedRoomId;
    dungeon.lockedRoomId = msg.lockedRoomId;
    dungeon.bossDefeated = !!msg.bossDefeated;
    dungeon.stageCompleted = !!msg.stageCompleted;
    if (prevLocked!==dungeon.lockedRoomId && dungeon.rooms[dungeon.lockedRoomId]) {
      teleportPlayerIntoRoom(dungeon.rooms[dungeon.lockedRoomId], false);
    }
    if (Array.isArray(msg.rooms)) {
      for (const sr of msg.rooms) {
        const localR = dungeon.rooms[sr.id];
        if (!localR) continue;
        if (sr.visited) localR.visited = true;
        if (sr.peeked) localR.peeked = true;
        localR.cleared = !!sr.cleared;
        localR.state = sr.state;
        localR.remainingToSpawn = sr.remainingToSpawn || 0;
        localR.stairsOpen = !!sr.stairsOpen;
      }
    }
    if (Array.isArray(msg.enemies)) {
      const prevByUid = new Map(enemies.map(e => [e.uid, e]));
      const nextEnemies = [];
      for (const se of msg.enemies) {
        if (se.hp <= 0) continue;
        const ex = prevByUid.get(se.uid);
        if (ex) {
          ex.tx = se.x; ex.ty = se.y; ex.dashTimer=se.dashTimer || 0;
          if (se.hp<ex.hp) ex.hitFlash=0.11;
          ex.hp = se.hp; ex.maxHp = se.maxHp;
          ex.shieldHp = se.shieldHp; ex.maxShieldHp = se.maxShieldHp;
          ex.facingAngle = se.facingAngle; ex.alerted = se.alerted; ex.dmg = se.dmg;
          ex.spawnGrace = se.spawnGrace !== undefined ? se.spawnGrace : (ex.spawnGrace || 0);
          if(ex.telegraph&&!se.tg&&ex.telegraph.kind!=='ordinary'){
            ex.strikeMove=null;ex.strikeEnd=elapsedTime+.18;
          }
          if(se.tg?.cast&&!se.tg.kind){
            if(ex.telegraph?.cast===se.tg.cast)ex.telegraph.timer=se.tg.timer;
          }else ex.telegraph=se.tg?{...se.tg}:null;
          nextEnemies.push(ex);
        } else {
          nextEnemies.push({
            uid: se.uid, roomId: se.roomId, type: se.type, char: se.char,
            x: se.x, y: se.y, tx: se.x, ty: se.y, vx: 0, vy: 0, r: se.r,
            hp: se.hp, maxHp: se.maxHp, shieldHp: se.shieldHp, maxShieldHp: se.maxShieldHp,
            speed: 90, dmg: se.dmg, color: se.color, kb: 0.2,
            facingAngle: se.facingAngle, alerted: se.alerted, hitFlash: 0, alertAnimTimer: 0,
            heardTimer: 0, chatText: '', chatTimer: 0, freezeTimer: 0, spawnGrace: se.spawnGrace !== undefined ? se.spawnGrace : 1.0,
            dashTimer: se.dashTimer || 0, telegraph: se.tg?.kind ? { ...se.tg } : null
          });
        }
      }
      enemies = nextEnemies;
    }
    if (Array.isArray(msg.eBullets)) {
      enemyBullets = msg.eBullets.filter(b=>!player.kit.blocked?.has(b.arrow)).map(b => ({ ...b }));
    }
  }

  function updateGuestEnemySync(sdt) {
    for (let i = enemies.length - 1; i >= 0; i--) {
      const e = enemies[i];
      if (e.hp <= 0) { enemies.splice(i, 1); continue; }
      if (e.hitFlash > 0) e.hitFlash -= sdt;
      if (isCoopGuest() && e.dashTimer>0) e.dashTimer=Math.max(0,e.dashTimer-sdt);
      if (e._pathTimer > 0) e._pathTimer -= sdt;
      if (e.spawnGrace > 0) e.spawnGrace = Math.max(0, e.spawnGrace - sdt);
      if (typeof e.tx === 'number' && typeof e.ty === 'number') {
        e.x += (e.tx - e.x) * Math.min(1, sdt * 16);
        e.y += (e.ty - e.y) * Math.min(1, sdt * 16);
      }
      if (e.telegraph && e.telegraph.timer > 0) e.telegraph.timer = Math.max(0, e.telegraph.timer - sdt);
      if (e.alerted && e.dashTimer > 0 && !(e.spawnGrace > 0) && !player.downed && dist2(player.x, player.y, e.x, e.y) <= (player.r + e.r + 1) ** 2) {
        e.dashTimer=0; hurtPlayer(e.dmg, e.x, e.y, e, e.uid);
      }
    }
  }

  function tickCoopSync(dt) {

    if (!isCoopLive() || !dungeon || !player) return;
    for (const a of allies.values()) {
      if (a && typeof a.tx === 'number' && typeof a.ty === 'number') {
        a.x += (a.tx - a.x) * Math.min(1, dt * 16);
        a.y += (a.ty - a.y) * Math.min(1, dt * 16);
      }
    }
    coop.stateTimer += dt;
    if (coop.stateTimer >= 0.05) { coop.stateTimer = 0; sendPlayerStateNow(); }
    if (isCoopHost()) {
      coop.worldTimer += dt;
      if (coop.worldTimer >= 0.065) { coop.worldTimer = 0; broadcastWorldSync(); }
    }
  }

  // =========================================================================
  // --- MAIN UPDATE LOOP
  // =========================================================================
  function update(dt) {
    if(state==='pause')return;
    tickCoopSync(dt);
    if (bannerTimer > 0) { bannerTimer -= dt; if (bannerTimer <= 0) waveBanner.classList.remove('show'); }
    if (state === 'boss_intro') { updateBossIntro(dt); return; }
    if (state === 'execute') { updateBossExecution(dt); return; }

    if (state === 'stealth_kill') { updateStealthAssassination(dt); return; }
    if (state !== 'playing' || !player || !dungeon) return;
    if(!isCoopLive() && performance.now()<hitPauseUntil)return;

    const sdt = dt * gameSpeed;
    elapsedTime += sdt;

    if (player.invuln > 0) player.invuln = Math.max(0, player.invuln - sdt);
    if(atHome())practiceTick(sdt);
    if (player.potionCd > 0) { player.potionCd = Math.max(0, player.potionCd - sdt); updatePotionBtnUI(); }
    if (player.fireCd > 0) player.fireCd = Math.max(0, player.fireCd - sdt);
    if (player.weaponSwingAnim > 0) player.weaponSwingAnim = Math.max(0, player.weaponSwingAnim - sdt);
    if (player.blockCd > 0) player.blockCd = Math.max(0, player.blockCd - sdt);
    if (player.blockFlashTimer > 0) player.blockFlashTimer = Math.max(0, player.blockFlashTimer - sdt);
    if (player.noHealTimer > 0) player.noHealTimer = Math.max(0, player.noHealTimer - sdt);

    for (const k in player.hitInvulnByEnemy) { player.hitInvulnByEnemy[k] -= sdt; if (player.hitInvulnByEnemy[k] <= 0) delete player.hitInvulnByEnemy[k]; }

    if (!player.downed && player.hpRegen > 0 && !(player.noHealTimer > 0) && player.hp < player.maxHp) player.hp = Math.min(player.maxHp, player.hp + player.hpRegen * sdt);
    stepMoves(sdt); if(state!=="playing")return;

    if (player.classId === 'warrior') {
      if (warriorAtkHold && !player.isBlocking) {
        warriorAtkHoldTime += sdt;
        if (warriorAtkHoldTime >= .16) {
          player.isWarriorCharging = true; player.warriorChargeTime = warriorAtkHoldTime;
          if (player.warriorChargeTime >= spinNeed() && !player.warriorChargeNotified) { player.warriorChargeNotified = true; SFX.sheathFull(); vfx.push({ type: 'ring', x: player.x, y: player.y, r: 10, maxR: 54, color: '#eeb962', life: 0.25, maxLife: 0.25, lineW: 3 }); }
        }
        updateWarriorBtnsUI();
      }
      if (player.warriorSpinTimer > 0) {
        player.warriorSpinTimer -= sdt;
        const prog = 1 - Math.max(0, player.warriorSpinTimer) / player.warriorSpinTotal;
        if (player.warriorSpinHitsDone === 0 && prog >= 0.16) { player.warriorSpinHitsDone = 1; triggerWarriorSpinHit(0); }
        else if (player.warriorSpinHitsDone === 1 && prog >= 0.62) { player.warriorSpinHitsDone = 2; triggerWarriorSpinHit(1); }
else if(player.warriorSpinHitsDone===2&&prog>=.86){player.warriorSpinHitsDone=3;triggerWarriorSpinHit(2)}

      }
      if (player.isBlocking) { player.blockTime += sdt; if (player.blockTime >= getWarriorDefMaxDur()) releaseWarriorDefPress(); else updateWarriorBtnsUI(); }
      else if (player.blockCd > 0) updateWarriorBtnsUI();
    }

    if (player.classId === 'assassin' && assassinHold) {
      if (player.fireCd <= 0) {
        assassinHoldTime += sdt;
        if (assassinHoldTime >= .15) {
          if (!player.isSheathed) { player.isSheathed = true; SFX.sheathClick(); }
          player.sheathTime=assassinHoldTime;
          if (player.sheathTime >= flashNeed() && !player.sheathMaxNotified) { player.sheathMaxNotified = true; SFX.sheathFull(); vfx.push({ type: 'ring', x: player.x, y: player.y, r: 12, maxR: 60, color: '#d4adff', life: 0.3, maxLife: 0.3, lineW: 3 }); }
          if (player.sheathTime >= 3.5 && !player.sheathRootNotified) { player.sheathRootNotified = true; showStatus('凝势定身'); }
          updateAssassinBtnUI();
        }
      }
    }

    let mx = 0, my = 0;
    if (isActionDown('up')) my -= 1;
    if (isActionDown('down')) my += 1;
    if (isActionDown('left')) mx -= 1;
    if (isActionDown('right')) mx += 1;
    if (joyMove.active) { mx += joyMove.vx; my += joyMove.vy; }
    if(teamBag){mx=my=0}
    const mLen = Math.hypot(mx, my);
    if (mLen > 0.08) {
      mx /= Math.max(1, mLen); my /= Math.max(1, mLen); moveInputAngle = Math.atan2(my, mx);
      if (!mouse.active && !warriorDefDrag.active && !warriorAtkDrag.active && !assassinAtkDrag.active) player.aimAngle = moveInputAngle;
    } else { mx = 0; my = 0; moveInputAngle = null; }

    // Aim controls the attack vector independently of the walking sprite.
    if (mouse.active && !warriorDefDrag.active && !warriorAtkDrag.active && !assassinAtkDrag.active) {
      const {x:worldMx,y:worldMy}=cursorInWorld();
      player.aimAngle = Math.atan2(worldMy - player.y, worldMx - player.x);
    }

    if (player.downed) {
      player.curActualSpeed = 0;
      player.isQinggong = false;
      player.revivingAlly = false; player.reviveTimer = 0;
      if (isCoopLive() && isAllPlayersDowned()) { coopSend({ type: 'team_wipe' }); triggerGameOver(); return; }
    } else {
      const inCombat = !atHome() && ((dungeon.lockedRoomId !== null) || enemies.some(e => e.hp > 0 && e.alerted && e.roomId === dungeon.currentRoomId));
      player.isQinggong = !player.kit.shroud&&!player.isStealth && !inCombat && !player.isBlocking && !player.isWarriorCharging && !player.isSheathed;
      let spd = player.isStealth ? 40 : player.moveSpeed;
      if (!player.isStealth) {
        if (player.isQinggong) spd *= 1.85;

        if (player.isBlocking) spd *= 0.45;
        if (player.isWarriorCharging) spd *= 0.62;
        if (player.isSheathed) spd = player.sheathTime >= 3.5 ? 0 : spd * 0.48;
      } else if (player.isSheathed && player.sheathTime >= 3.5) {
        spd = 0;
      }
if(player.kit.shroud)spd*=1.45;
      if(player.kit.flurry||player.kit.gather>.1)spd*=.46;
      if(player.kit.peak!=null)spd*=.36;
      player.curActualSpeed = mLen > 0.08 ? spd : 0;
      const fromX=player.x,fromY=player.y;
      if(!player.kit.travel&&!player.kit.root)moveEntityWalkable(player,mx*spd*sdt,my*spd*sdt);
      // Only locomotion chooses a walking sprite. Keep the last side on vertical input.
      const heading=player.kit.travel?.a??moveInputAngle;
      if(heading!=null){
        const horizontal=Math.cos(heading);
        if(Math.abs(horizontal)>.15)player.faceDir=Math.sign(horizontal);
        else player.faceDir??=1;
      }else if(player.activeCut?.life>0||player.artPose||player.isBlocking||player.isWarriorCharging||player.isSheathed){
        const horizontal=Math.cos(player.artPose?.a??(player.activeCut?.life>0?player.activeCut.angle:player.aimAngle));
        if(Math.abs(horizontal)>.12)player.faceDir=Math.sign(horizontal);
      }
      const dx=player.x-fromX,dy=player.y-fromY,dist=Math.hypot(dx,dy);
      if(player.isQinggong&&dist>.01&&mLen>.08&&dist<65){
        const spacing=14/effectDensity()**.5;
        let next=player.windNext??0;
        for(;next<dist;next+=spacing){
          const side=player.windSide=-(player.windSide||1);
          vfx.push({type:'footwind',x:fromX+dx*next/dist,y:fromY+dy*next/dist+player.r*.8,
            angle:Math.atan2(dy,dx),side,life:.27,maxLife:.27});
        }
        player.windNext=next-dist;
      }else player.windNext=0;
    }

    // 5-Second One-Tap Ally Revive Channeling (cancels if moving too far or knocked down)
    if (!player.downed && player.revivingAlly) {
      const revTarget = player.revivingAllyId ? allies.get(player.revivingAllyId) : null;
      if (!isCoopLive() || !revTarget || !revTarget.downed || Math.hypot(player.x - revTarget.x, player.y - revTarget.y) > 104) {
        player.revivingAlly = false; player.revivingAllyId = null; player.reviveTimer = 0;
      } else {
        player.reviveTimer += sdt;
        if (player.reviveTimer >= 5.0) {
          const targetId = player.revivingAllyId;
          player.revivingAlly = false; player.revivingAllyId = null; player.reviveTimer = 0;
          revTarget.downed = false;
          SFX.spring(); SFX.upgrade();
          vfx.push({ type: 'ring', x: revTarget.x, y: revTarget.y, r: 10, maxR: 115, color: '#4ade80', life: 0.5, maxLife: 0.5, lineW: 4 });
          addParticles(revTarget.x, revTarget.y, '#4ade80', 18, 175, { kind:'shard' });
          showStatus(`妙手回春 · ${targetId} 半血复活！`);
          showBanner(`救援成功 · 队友 ${targetId} 半血重返战阵！`, 1.8);
          coopSend({ type: 'revive_ally', targetId });
        }
      }
    }

    if (!player.downed && !player.kit.travel && !player.kit.shift && player.kit.peak==null&&!player.kit.fields.some(f=>f.plus&&distance(f,player)<=f.r) && !(player.kit.strongSpin&&player.warriorSpinTimer>0) && !(player.kit.guard>0&&player.shieldHp>0)) separateFighters(player, player.x, player.y, null);
    const curRoom = findRoomContaining(player.x, player.y);
    if (curRoom) { dungeon.currentRoomId = curRoom.id; if (!curRoom.visited) { curRoom.visited = true; curRoom.peeked = true; } }

    // Discovery follows entry, separately from movement and combat locks.
    const vis = getDungeonVisibilitySets();
    for (const rm of dungeon.rooms) {
      const known = vis.litRoomIds.has(rm.id), adjacent = vis.adjRoomIds.has(rm.id);
      rm.peeked = known || adjacent;
      const targetFog = known ? 0 : adjacent ? 0.52 : 1;
      rm.fogAlpha += (targetFog - rm.fogAlpha) * Math.min(1, dt * 7.5);
    }

    // Find eligible Stealth Assassination target (within 8 units when in stealth!)
    stealthTarget = null;
    if (player.isStealth && !player.downed) {
      let bestD = Infinity;
      for (const e of enemies) {
        if (e.hp <= 0 || e.alerted) continue;
        const maxR = 8 * PX_PER_UNIT + player.r + e.r;
        const d = Math.hypot(e.x - player.x, e.y - player.y);
        if (d <= maxR && d < bestD && hasLineOfSight(player.x, player.y, e.x, e.y, dungeon.rooms[e.roomId])) {
          bestD = d; stealthTarget = e;
        }
      }
    }

    // Keep the arena centered while sealed, track the hero on small screens.
    const arena = dungeon.rooms[dungeon.lockedRoomId];
    const fullView = arena && viewW >= (arena.w+96)*worldZoom()*aspectX() && viewH >= (arena.h+135)*worldZoom();
    const focus = atHome()?yardFocus():bambooView() ? terraceFocus(dt) : fullView ? { x:arena.cx, y:arena.cy-46 } : player;
    camera.x += (focus.x - camera.x) * Math.min(1, dt * 8.5);
    camera.y += (focus.y - camera.y) * Math.min(1, dt * 8.5);
    if (camera.shake > 0) camera.shake = Math.max(0, camera.shake - dt * 22);

    if(atHome())woodPractice();
    updateInteractables(curRoom);

    if (!atHome()&&!isCoopGuest()) {
      if (dungeon.lockedRoomId !== null) {
        const lockRoom = dungeon.rooms[dungeon.lockedRoomId];
        if (lockRoom && lockRoom.state === 'combat' && lockRoom.remainingToSpawn > 0) {
          lockRoom.spawnTimer -= sdt;
          if (lockRoom.spawnTimer <= 0) { spawnReinforcementBurst(lockRoom); lockRoom.spawnTimer = 1.65; }
        }
      }
      for (let i = spawnTelegraphs.length - 1; i >= 0; i--) {
        const st = spawnTelegraphs[i]; st.life -= sdt;
        if (st.life <= 0) {
          const rm = dungeon.rooms[st.roomId];
          spawnTelegraphs.splice(i, 1);
          if (!rm) continue;
          // A disconnect can lower the cap during the warning animation.
          if (getRoomEnemiesCount(rm.id) >= getMaxAliveCap()) rm.remainingToSpawn++;
          else spawnEnemyInRoom(rm, st.x, st.y, st.type, true);
        }
      }
      updateEnemies(sdt);
      if (state !== 'playing') return;
    } else if(!atHome()){
      updateGuestEnemySync(sdt);
      if (!player.downed) separateFighters(player,player.x,player.y,null);
    }
    updateBullets(sdt);
    if (state !== 'playing') return;

    for (let i = drops.length - 1; i >= 0; i--) {
      const d = drops[i]; d.life -= sdt;
      if(d.shared&&isCoopLive()&&d.life<=0){
        if(isCoopHost()){
          coopSend({type:'share_taken',trip:dungeon.trip,id:d.shared,winner:null});
          drops.splice(i,1);
        }
        continue;
      }
      if (d.pickupDelay > 0) d.pickupDelay = Math.max(0, d.pickupDelay - sdt);
      if (d.warnCd > 0) d.warnCd = Math.max(0, d.warnCd - sdt);
      if (!(d.pickupDelay > 0) && dist2(player.x, player.y, d.x, d.y) <= (player.r + 26) ** 2) {
        if(d.type==='cash'){
          player.copper=(player.copper||0)+d.value;
          addFloatText(d.x,d.y-24,'+'+d.value+' 铜','#ffe39c',14);
          drops.splice(i,1);SFX.sheathClick();persistActiveSlot();
        }else if (d.type === 'potion') {
          player.potions = (player.potions || 0) + 1;
          SFX.spring();
          vfx.push({ type: 'ring', x: d.x, y: d.y, r: 6, maxR: 38, color: '#dc2626', life: 0.28, maxLife: 0.28, lineW: 2.2 });
          showStatus(`拾取血瓶 +1 (共${player.potions})`);
          updatePotionBtnUI();
          drops.splice(i, 1);
        } else if (d.type === 'equip') {
          if(d.shared&&isCoopLive()&&(player.downed||(teamBag&&d.owner===coop.myId)))continue;
          if(player.equipStash.length<MAX_STASH_SLOTS){
            if(d.shared&&isCoopLive()){
              if(isCoopHost())claimShared(d,coop.myId);
              else if(!d.claiming){
                d.claiming=true;sendPlayerStateNow();
                coopSend({type:'share_claim',id:d.shared,trip:dungeon.trip});
              }
            }else if(receiveGroundItem(d))drops.splice(i,1);
          }else if(!(d.warnCd>0)){
            d.warnCd = 2.0;
            showStatus('行囊已满(36/36)，请先前往铸魂炉熔炼装备！');
          }
        } else {
          drops.splice(i, 1);
        }
      } else if (d.life <= 0) drops.splice(i, 1);
    }

    for (let i = vfx.length - 1; i >= 0; i--) {
      const v = vfx[i]; v.life -= sdt;

      if (v.life <= 0) vfx.splice(i, 1);
    }
    for (let i = afterimages.length - 1; i >= 0; i--) { afterimages[i].life -= sdt; if (afterimages[i].life <= 0) afterimages.splice(i, 1); }
    for (let i = particles.length - 1; i >= 0; i--) { const pt = particles[i]; pt.x += pt.vx * sdt; pt.y += pt.vy * sdt; pt.vx *= Math.pow(0.18, sdt); pt.vy *= Math.pow(0.18, sdt); if (pt.vrot) pt.rot += pt.vrot * sdt; pt.life -= sdt; if (pt.life <= 0) particles.splice(i, 1); }
    for (let i = floatTexts.length - 1; i >= 0; i--) { floatTexts[i].y += floatTexts[i].vy * sdt; floatTexts[i].life -= sdt; if (floatTexts[i].life <= 0) floatTexts.splice(i, 1); }

    if(player.warriorSpinTimer>0&&Math.random()<sdt*24){ const ac='#d97706';

      spawnAfterimage(player.x, player.y, player.r, '我', '#fef3c7', ac, 0.24);
    }

    updateHUD();
  }

  function updateEnemies(sdt) {

    // A riposte can remove several combatants during a single enemy's turn.
    const turnOrder = player.isBlocking ? enemies.slice() : enemies;
    for (let i = turnOrder.length - 1; i >= 0; i--) {
      if (state !== 'playing') return;
      const e = turnOrder[i];
      if (e.hp <= 0) {
        const idx = enemies.indexOf(e);
        if (idx >= 0) enemies.splice(idx, 1);
        continue;
      }
      const room = dungeon.rooms[e.roomId]; if (!room) continue;
      if (e.hitFlash > 0) e.hitFlash -= sdt;
      if (e._pathTimer > 0) e._pathTimer -= sdt;
      if (e.spawnGrace > 0) e.spawnGrace = Math.max(0, e.spawnGrace - sdt);
      if (e.alertAnimTimer > 0) e.alertAnimTimer -= sdt;
      if (e.heardTimer > 0) e.heardTimer -= sdt;

      if (e.chatTimer > 0) { e.chatTimer -= sdt; if (e.chatTimer <= 0) e.chatText = ''; }
      if (e.chatCd > 0) e.chatCd -= sdt;

      if (Math.abs(e.vx) > 2 || Math.abs(e.vy) > 2) { moveEntityWalkable(e, e.vx * sdt, e.vy * sdt, e.roomId); e.vx *= Math.pow(0.06, sdt); e.vy *= Math.pow(0.06, sdt); }
      if (e.freezeTimer > 0) { e.freezeTimer -= sdt; e.telegraph = null; continue; }

      // Pick nearest alive target across Host + all Co-op Allies (up to 4 players)!
      const liveTargets = [];
      if (player && !player.downed) liveTargets.push(player);
      if (isCoopHost()) {
        for (const a of allies.values()) if (a && !a.downed) liveTargets.push(a);
      }
      if(major(e)){
        for(let k=liveTargets.length-1;k>=0;k--){
          const u=liveTargets[k];
          if((u===player?dungeon.currentRoomId:u.roomId)!==room.id)liveTargets.splice(k,1);
        }
        if(!liveTargets.length)continue;
      }
if(!major(e)){
 for(let i=liveTargets.length-1;i>=0;i--){
  const u=liveTargets[i],k=u.kit;
  if((u===player?dungeon.currentRoomId:u.roomId)!==room.id){liveTargets.splice(i,1);continue}
  if(u.shroud||k?.shroud||k?.hold?.id===33){
   const shade=k?shadows(k).find(c=>c.decoy):u.decoy;
   if(shade)liveTargets[i]={x:shade.x,y:shade.y,roomId:room.id,r:15,curActualSpeed:0};
   else liveTargets.splice(i,1);
  }
 }
 if(!liveTargets.length)continue;
}
      let tgt = liveTargets[0] || player;
      if (liveTargets.length > 1) {
        let bestD2 = dist2(tgt.x, tgt.y, e.x, e.y);
        for (let k = 1; k < liveTargets.length; k++) {
          const dk2 = dist2(liveTargets[k].x, liveTargets[k].y, e.x, e.y);
          if (dk2 < bestD2) { bestD2 = dk2; tgt = liveTargets[k]; }
        }
      }

      if (!e.alerted) {
        const visionRange = getEnemyVisionRange(e);
for(const u of liveTargets){
 const d=distance(u,e),inCover=isPointInBambooCover(u.x,u.y,room);
 if((d<=(inCover?36:visionRange)&&Math.abs(normalizeAngle(direction(e,u)-e.facingAngle))<=.56||!u.isStealth&&!inCover&&d<30)&&hasLineOfSight(e.x,e.y,u.x,u.y,room)){
  alertRoom(room);break;
 }
}
if(e.alerted)continue;
soundCheck(e,room,liveTargets);
        if (e.chatCd <= 0 && e.chatTimer <= 0 && Math.random() < 0.015) {
          for (const other of enemies) {
            if (other !== e && other.roomId === e.roomId && !other.alerted && other.chatTimer <= 0 && dist2(e.x, e.y, other.x, other.y) < 150 * 150) {
              const pair = CHAT_PAIRS[Math.floor(Math.random() * CHAT_PAIRS.length)];
              e.chatText = pair[0]; e.chatTimer = 2.6; e.chatCd = 10 + Math.random() * 8;
              other.chatText = pair[1]; other.chatTimer = 3.2; other.chatCd = 10 + Math.random() * 8;
              e.facingAngle = Math.atan2(other.y - e.y, other.x - e.x); other.facingAngle = Math.atan2(e.y - other.y, e.x - other.x);
              e.patrolWait = 2.6; break;
            }
          }
        }
        if (e.type === 'soldier'||e.heardTimer>0) {
          if (e.patrolWait > 0) e.patrolWait -= sdt;
          else {
            const tx = (e.heardTimer > 0 && e.investigateX !== null) ? e.investigateX : e.patrolX;
            const ty = (e.heardTimer > 0 && e.investigateY !== null) ? e.investigateY : e.patrolY;
            const pdx = tx - e.x, pdy = ty - e.y;
            if (Math.hypot(pdx, pdy) < 18) {
              e.stuckTimer = 0;
              if (e.heardTimer > 0 && e.investigateX !== null) {
                e.investigateX = null; e.investigateY = null; e.patrolWait = 0.7;
              } else if (e.patrolRoute && e.patrolRoute.length > 0) {
                e.patrolIdx = (e.patrolIdx + 1) % e.patrolRoute.length;
                e.patrolX = e.patrolRoute[e.patrolIdx].x;
                e.patrolY = e.patrolRoute[e.patrolIdx].y;
                e.patrolWait = 0.85;
              } else {
                const np = findSafeRoomPoint(room, 18);
                e.patrolX = np.x; e.patrolY = np.y; e.patrolWait = 0.9;
              }
            } else {
              // Upgraded Grid BFS pathfinding so patrolling soldiers cleanly route around pillars & screens
              const pa = computeGridPathAngle(e, tx, ty, room);
              e.facingAngle += normalizeAngle(pa - e.facingAngle) * Math.min(1, sdt * 7);
              const spdMul = e.heardTimer > 0 ? 0.65 : 0.48;
              const expectedStep = e.speed * spdMul * sdt;
              const prevX = e.x, prevY = e.y;
              moveEntityWalkable(e, Math.cos(pa) * expectedStep, Math.sin(pa) * expectedStep, e.roomId);
              const moved = Math.hypot(e.x - prevX, e.y - prevY);
              if (moved < expectedStep * 0.25) {
                e.stuckTimer = (e.stuckTimer || 0) + sdt;
                if (e.stuckTimer >= 0.42) {
                  e.stuckTimer = 0;
                  e.steerDir = -(e.steerDir || 1);
                  if (e.heardTimer > 0 && e.investigateX !== null) {
                    e.investigateX = null; e.investigateY = null;
                  } else if (e.patrolRoute && e.patrolRoute.length > 0) {
                    e.patrolIdx = (e.patrolIdx + 1) % e.patrolRoute.length;
                    e.patrolX = e.patrolRoute[e.patrolIdx].x; e.patrolY = e.patrolRoute[e.patrolIdx].y;
                  } else {
                    const np = findSafeRoomPoint(room, 18);
                    e.patrolX = np.x; e.patrolY = np.y;
                  }
                }
              } else {
                e.stuckTimer = Math.max(0, (e.stuckTimer || 0) - sdt * 2);
              }
            }
          }
        } else if (e.type === 'archer' && e.chatTimer <= 0 && e.heardTimer <= 0) {
          const base = typeof e.baseFacing === 'number' ? e.baseFacing : e.facingAngle;
          e.facingAngle = base + Math.sin(elapsedTime * 0.85 + e.uid) * 0.42;
        }
        continue;
      }

      const dx = tgt.x - e.x, dy = tgt.y - e.y, d = Math.hypot(dx, dy) || 1, targetAng = Math.atan2(dy, dx);
      const turnRate = e.type === 'shield' ? 1.15 : 8.5;
      if (e.attackCd > 0) e.attackCd -= sdt;
      if(major(e)){
        // Cooldowns run independently. Don't start a skill in the middle of a combo.
        if(!e.telegraph||e.telegraph.kind==='ordinary')e.specialCd-=sdt;
        if(e.recover>0)e.recover=Math.max(0,e.recover-sdt);
      }
      let slowMult=e.pin>0?0:e.mountainSlow>0?.70:1;

      // --- Unified Enemy & Boss Attack Telegraph Execution ---
      if (e.telegraph) {
        const tg = e.telegraph;
        tg.timer -= sdt;
        // Track slight aim only in first 45% of archer aimLine
        if (tg.kind === 'aimLine' && tg.timer > tg.maxTimer * 0.45) {
          tg.angle = targetAng; e.facingAngle = targetAng;
        }
        if (tg.timer <= 0) {
          e.telegraph = null;
          e.strikeEnd=elapsedTime+.18;
          if(tg.kind==='ordinary'){
            resolveStroke(e,tg,room);
            continue;
          }
          if(tg.kind==='court'){
            e.strikeMove=null;courtImpact(e,tg,room);
            if(isCoopHost())coopSend({type:'court_hit',uid:e.uid,roomId:room.id,w:tg});
            e.telegraph=e.ritual?.shift()||null;
            if(tg.advance&&e.hp>0){
              spawnAfterimage(e.x,e.y,e.r,e.char,e.color,lacquer,.18);
              e.x=tg.advance.x;e.y=tg.advance.y;
            }
            e.specialCd=tg.basic?(e.type==="demon"&&e.hp<=e.maxHp*.5?.78:1.03):e.type==='demon'?(e.hp<e.maxHp*.5?1.23:1.67):1.75;
            continue;
          }
          if (tg.kind === 'aimLine') {
            enemyBullets.push({arrow:++nextArrow, x: e.x, y: e.y, vx: Math.cos(tg.angle) * 340, vy: Math.sin(tg.angle) * 340, r: 7, char: '矢', color: '#0284c7', dmg: e.dmg, life: tg.range/340, srcUid: e.uid });
            SFX.shoot(); e.specialCd = 1.65 + Math.random() * 0.55;
          } else if (tg.kind === 'meleeArc' || tg.kind === 'shieldBash') {
            const isShield = tg.kind === 'shieldBash';
            SFX.heavySwing();
            vfx.push({ type: 'slash', x: e.x, y: e.y, angle: tg.angle, radius: tg.range, arc: tg.arc * 2, life: 0.22, maxLife: 0.22, color: isShield ? '#0284c7' : '#b91c1c' });
            if (isCoopHost()) coopSend({ type: 'enemy_atk', uid: e.uid, kind: tg.kind, x: Math.round(e.x), y: Math.round(e.y), angle: +(tg.angle || 0).toFixed(2), range: tg.range, arc: tg.arc, dmg: e.dmg, color: e.color });
            const pdx = player.x - e.x, pdy = player.y - e.y;
            if(inZone(sector(e,tg.angle,tg.range,tg.arc),player,player.r)){
              hurtPlayer(e.dmg, e.x, e.y, e, `${e.uid}_atk`);
            }
            e.attackCd = isShield ? 1.45 : 1.05;
          } else if (tg.kind === 'bossDash') {
            e.dashTimer = 0.42; const spd=castTelegraphRayDist(e.x,e.y,tg.angle,tg.range,e.r,room)/e.dashTimer;
            e.dashVx = Math.cos(tg.angle) * spd; e.dashVy = Math.sin(tg.angle) * spd;
            SFX.katanaDraw(); addShake(6);
            vfx.push({ type: 'dimLine', x: e.x + Math.cos(tg.angle) * spd*.21, y: e.y + Math.sin(tg.angle) * spd*.21, angle: tg.angle, len: spd*.42, color: e.color, life: 0.34, maxLife: 0.34 });
            e.specialCd = e.type === 'demon' ? 1.55 : 1.95;
          } else if (tg.kind === 'bossFan') {
            const count = tg.count || 3;
            for (let k = 0; k < count; k++) {
              const a = tg.angle + (k - (count - 1) / 2) * 0.22;
              enemyBullets.push({arrow:++nextArrow, x: e.x, y: e.y, vx: Math.cos(a) * 305, vy: Math.sin(a) * 305, r: 9, char: e.type === 'demon' ? '煞' : '刃', color: e.color, dmg: Math.round(e.dmg * 0.72), life: tg.range/305, srcUid: e.uid });
            }
            SFX.heavySwing(); addShake(5);
            e.specialCd = e.type === 'demon' ? 1.55 : 1.95;
          } else if (tg.kind === 'bossSlam') {
            SFX.thunder(); addShake(10);
            vfx.push({ type: 'ring', x: e.x, y: e.y, r: 16, maxR: tg.range, color: e.color, life: 0.40, maxLife: 0.40, lineW: 5 });
            vfx.push({ type: 'innerPulse', x: e.x, y: e.y, radius: tg.range, color: e.color, life: 0.32, maxLife: 0.32 });
            addParticles(e.x, e.y, e.color, 18, 230, { kind: 'spark' });
            if (isCoopHost()) coopSend({ type: 'enemy_atk', uid: e.uid, kind: 'bossSlam', x: Math.round(e.x), y: Math.round(e.y), range: tg.range, dmg: Math.round(e.dmg * 1.15), color: e.color });
            if (Math.hypot(player.x - e.x, player.y - e.y) <= tg.range + player.r) {
              hurtPlayer(Math.round(e.dmg * 1.15), e.x, e.y, e, `${e.uid}_slam`);
            }
            e.specialCd = e.type === 'demon' ? 1.65 : 2.1;
          }
        }
        continue;
      }

      e.facingAngle += Math.max(-turnRate * sdt, Math.min(turnRate * sdt, normalizeAngle(targetAng - e.facingAngle)));

      if (e.type === 'archer') {
        const pref = d < 155 ? -0.75 : (d > 290 ? 0.9 : 0);
        moveEntityWalkable(e, (Math.cos(targetAng) * pref + Math.cos(targetAng + Math.PI * 0.5 * e.orbitDir) * 0.35) * e.speed * slowMult * sdt, (Math.sin(targetAng) * pref + Math.sin(targetAng + Math.PI * 0.5 * e.orbitDir) * 0.35) * e.speed * slowMult * sdt, e.roomId);
        e.specialCd -= sdt;
        if (e.specialCd <= 0 && hasLineOfSight(e.x, e.y, tgt.x, tgt.y, room)) {
          e.telegraph = { kind: 'aimLine', timer: 0.55, maxTimer: 0.55, angle: targetAng, range: 340, label: '弦!' };
        }
      } else if (e.type === 'shield') {
        const shieldPathAng = computeGridPathAngle(e, tgt.x, tgt.y, room);
        const moveAng = hasClearMoveLine(e.x, e.y, tgt.x, tgt.y, e.r * 0.78, room) ? e.facingAngle : shieldPathAng;
        moveEntityWalkable(e, Math.cos(moveAng) * e.speed * slowMult * sdt, Math.sin(moveAng) * e.speed * slowMult * sdt, e.roomId);
        if (d <= e.r + player.r + 42 && e.attackCd <= 0 && Math.abs(normalizeAngle(targetAng - e.facingAngle)) <= 0.72) {
          e.telegraph = { kind: 'shieldBash', timer: 0.52, maxTimer: 0.52, angle: e.facingAngle, range: 68, arc: 0.85, label: '盾撞!' };
        }
      } else if (e.type === 'boss' || e.type === 'demon') {
        if(e.recover>0)continue;
        if(e.specialCd<=0){
          planLord(e,tgt,room);
        }else if(!startExchange(e,tgt,d,room)&&d>e.r+57){
          const a=computeGridPathAngle(e,tgt.x,tgt.y,room);
          moveEntityWalkable(e,Math.cos(a)*e.speed*slowMult*sdt,Math.sin(a)*e.speed*slowMult*sdt,e.roomId);
        }
      }else if(e.type==='miniboss'){
        if (e.dashTimer > 0) {
          e.dashTimer -= sdt;
          moveEntityWalkable(e, e.dashVx * sdt, e.dashVy * sdt, e.roomId);
          if (Math.random() < sdt * 26) spawnAfterimage(e.x, e.y, e.r, e.char, e.color, '#991b1b', 0.22);
        } else {
          const chaseAng = computeGridPathAngle(e, tgt.x, tgt.y, room);
          moveEntityWalkable(e, Math.cos(chaseAng) * e.speed * slowMult * sdt, Math.sin(chaseAng) * e.speed * slowMult * sdt, e.roomId);
          e.specialCd -= sdt;
          if (e.specialCd <= 0) {
            e.phaseStep = (e.phaseStep + 1) % 3;
            const isDemon = e.type === 'demon';
            if (e.phaseStep === 0) {
              e.telegraph = { kind: 'bossDash', timer: isDemon ? 0.54 : 0.64, maxTimer: isDemon ? 0.54 : 0.64, angle: targetAng, range: isDemon ? 245 : 210, width: e.r * 2, label: '【突袭】' };
              SFX.alert();
            } else if (e.phaseStep === 1) {
              const cnt = isDemon ? 7 : (e.type === 'boss' ? 5 : 3);
              e.telegraph = { kind: 'bossFan', timer: isDemon ? 0.56 : 0.66, maxTimer: isDemon ? 0.56 : 0.66, angle: targetAng, range: 260, count: cnt, label: isDemon ? '【重斩】' : '【剑气】' };
              SFX.sheathClick();
            } else {
              const rad = isDemon ? 165 : (e.type === 'boss' ? 140 : 112);
              e.telegraph = { kind: 'bossSlam', timer: isDemon ? 0.68 : 0.78, maxTimer: isDemon ? 0.68 : 0.78, angle: targetAng, range: rad, label: isDemon ? '【灭世】' : (e.type === 'boss' ? '【震岳】' : '【重砸】') };
              SFX.alert();
            }
          }
        }
      } else {
        const chaseAng = computeGridPathAngle(e, tgt.x, tgt.y, room);
        moveEntityWalkable(e, Math.cos(chaseAng) * e.speed * slowMult * sdt, Math.sin(chaseAng) * e.speed * slowMult * sdt, e.roomId);
        if (d <= e.r + player.r + 38 && e.attackCd <= 0) {
          e.telegraph = { kind: 'meleeArc', timer: 0.42, maxTimer: 0.42, angle: targetAng, range: 62, arc: 0.78, label: '斩!' };
        }
      }

      for (let j = i - 1; j >= 0; j--) {
        const o = turnOrder[j]; if (o.hp <= 0 || o.roomId !== e.roomId) continue;
        const sdx = e.x - o.x, sdy = e.y - o.y, minD = e.r + o.r, d2 = sdx * sdx + sdy * sdy;
        if (d2 > 0 && d2 < minD * minD) { const dist = Math.sqrt(d2), push = (minD - dist) * 0.35; moveEntityWalkable(e, (sdx / dist) * push, (sdy / dist) * push, e.roomId); }
      }
      if (e.hp>0 && e.dashTimer>0 && !(e.spawnGrace>0) && dist2(player.x,player.y,e.x,e.y)<=(player.r+e.r+1)**2) {
        e.dashTimer=0; hurtPlayer(e.dmg,e.x,e.y,e,e.uid);
      }
    }
  }

  function updateBullets(sdt) {
    for (let i = bullets.length - 1; i >= 0; i--) {
      const b = bullets[i]; b.x += b.vx * sdt; b.y += b.vy * sdt; b.life -= sdt;
      if (b.life <= 0 || !isPointWalkable(b.x, b.y, 4)) { bullets.splice(i, 1); continue; }
      for (let j = enemies.length - 1; j >= 0; j--) {
        const e = enemies[j]; if (e.hp <= 0 || b.hitSet.has(e.uid)) continue;
        if (dist2(b.x, b.y, e.x, e.y) <= (b.r + e.r) ** 2) {
          b.hitSet.add(e.uid); dealDamage(e, b.dmg, b.vx * 0.25, b.vy * 0.25, true, b.color, false, b.x - b.vx * 0.05, b.y - b.vy * 0.05);
          if (state === 'execute') return;
          if (b.pierce > 0) b.pierce--; else { bullets.splice(i, 1); break; }
        }
      }
    }
    for (let i = enemyBullets.length - 1; i >= 0; i--) {
      const b = enemyBullets[i]; b.x += b.vx * sdt; b.y += b.vy * sdt; b.life -= sdt;
      if (b.life <= 0 || !isPointWalkable(b.x, b.y, 3)) { enemyBullets.splice(i, 1); continue; }
      if(player.kit?.wheel>0&&distance(player,b)<82+b.r){
        enemyBullets.splice(i,1);deflectArrow(b);continue;
      }
      if (dist2(b.x, b.y, player.x, player.y) <= (b.r + player.r) ** 2) {

        enemyBullets.splice(i, 1);
        hurtPlayer(b.dmg, b.x - b.vx * 0.05, b.y - b.vy * 0.05, null, `eb_${b.srcUid}`);
        if (state !== 'playing') return;
      }
    }
  }

  function updateInteractables(curRoom) {
    activeInteractable = null;
    if(atHome())return nearHouse();
    if (!player || player.downed) { btnInteract.classList.add('hidden'); return; }
    // Priority #1: Co-op Nearest Downed Ally Revive (5-second one-tap channel when standing near downed teammate!)
    if (isCoopLive()) {
      let nearDowned = null, nearD = 92;
      for (const [pid, a] of allies.entries()) {
        if (!a || !a.downed) continue;
        const d = Math.hypot(player.x - a.x, player.y - a.y);
        if (d <= nearD) { nearD = d; nearDowned = { pid, a }; }
      }
      if (nearDowned) {
        const rem = Math.max(0, 5.0 - (player.reviveTimer || 0));
        activeInteractable = {
          type: 'revive_ally',
          targetId: nearDowned.pid,
          label: (player.revivingAlly && player.revivingAllyId === nearDowned.pid) ? `正在救援 ${nearDowned.pid} (${rem.toFixed(1)}s)` : `救援 ${nearDowned.pid} [G] (5秒)`
        };
        btnInteract.textContent = activeInteractable.label;
        btnInteract.classList.remove('hidden');
        return;
      }
    }
    if (stealthTarget) {
      activeInteractable = { type: 'stealth_kill', target: stealthTarget, label: '潜行处决 [G / 左键]' };
      btnInteract.textContent = activeInteractable.label;
      btnInteract.classList.remove('hidden');
      return;
    }
    if (!curRoom || dungeon.lockedRoomId !== null) { btnInteract.classList.add('hidden'); return; }
    const dCenter = Math.hypot(player.x - curRoom.cx, player.y - curRoom.cy);
    if (curRoom.type === 'spring' && !curRoom.used && dCenter < 92) activeInteractable = { type: 'spring', room: curRoom, label: '饮泉回满血 [G]' };
    else if (curRoom.type === 'apothecary' && !curRoom.used && dCenter < 92) activeInteractable = { type: 'apothecary', room: curRoom, label: '丹房取药 · 血瓶+2 [G]' };
      else if(curRoom.type==='furnace'&&dCenter<103)activeInteractable={type:'furnace',room:curRoom,label:'铸魂炉 [G]'};
    else if (curRoom.type === 'bell' && !curRoom.used && dCenter < 92) activeInteractable = { type: 'bell', room: curRoom, label: '鸣钟静心 · 暴击+8% [G]' };
    else if (curRoom.type === 'chest' && !curRoom.chestPicked && curRoom.chests) {
      let bestIdx = -1, bestD = 78;
      curRoom.chests.forEach((ch, idx) => {
        if (ch.vanished || ch.opened) return;
        const d = Math.hypot(player.x - ch.x, player.y - ch.y);
        if (d < bestD) { bestD = d; bestIdx = idx; }
      });
      if (bestIdx >= 0) activeInteractable = { type: 'chest', room: curRoom, chestIdx: bestIdx, label: '开启此古箱 [G]' };
    }
    else if (curRoom.type === 'boss' && curRoom.stairsOpen && dCenter < 105) activeInteractable = { type: 'stairs', room: curRoom, label: `前往第 ${currentFloor + 1} 层 [G]` };

    if (activeInteractable) { btnInteract.textContent = activeInteractable.label; btnInteract.classList.remove('hidden'); }
    else btnInteract.classList.add('hidden');
  }

  function triggerInteract() {
    if (!activeInteractable || state !== 'playing' || !player || player.downed) return;
    initAudio();
    if(atHome())return useHouse(activeInteractable.house);
    const { type, room } = activeInteractable;
    if (type === 'revive_ally') {
      if (!player.revivingAlly || player.revivingAllyId !== activeInteractable.targetId) {
        player.revivingAlly = true;
        player.revivingAllyId = activeInteractable.targetId;
        player.reviveTimer = 0;
        SFX.spring();
        showStatus(`开始救援 ${activeInteractable.targetId}（保持靠近5秒）`);
      }
      return;
    }
    if (type === 'stealth_kill') {
      startStealthAssassination(activeInteractable.target);
      return;
    }
    if (type === 'spring') {
      room.used = true; player.hp = player.maxHp; SFX.spring();
      vfx.push({ type: 'ring', x: room.cx, y: room.cy, r: 12, maxR: 120, color: '#16a34a', life: 0.45, maxLife: 0.45, lineW: 4 });
      showBanner('灵泉回春 · 气血全满', 1.4);
    } else if (type === 'apothecary') {
      room.used = true;
      player.potions = (player.potions || 0) + 2;
      player.potionCd = 0;
      SFX.spring(); SFX.upgrade();
      vfx.push({ type: 'ring', x: room.cx, y: room.cy, r: 12, maxR: 135, color: '#059669', life: 0.48, maxLife: 0.48, lineW: 3.8 });
      addParticles(room.cx, room.cy, '#10b981', 16, 175, { kind:'shard' });

      showBanner('济世药庐 · 获得 2 瓶血瓶', 1.7);
      updatePotionBtnUI();
    } else if (type === 'furnace') {
      openSmelt(room);return;

    } else if (type === 'bell') {
      room.used = true; player.bellCritBonus = +((player.bellCritBonus || 0) + 0.08).toFixed(4);
      recalcPlayerStats(player, true);
      SFX.array(); SFX.upgrade();
      vfx.push({ type: 'ring', x: room.cx, y: room.cy, r: 14, maxR: 160, color: '#b45309', life: 0.55, maxLife: 0.55, lineW: 4 });

      showBanner('古钟长鸣 · 暴击率 +8%', 1.6);
    } else if (type === 'chest') {
      const idx = activeInteractable.chestIdx;
      room.chestPicked = true;
      room.chests.forEach((ch, i) => {
        if (i === idx) {
          ch.opened = true;
        } else {
          ch.vanished = true;
          addParticles(ch.x, ch.y, '#292524', 12, 120, { kind:'shard' });
          vfx.push({ type: 'ring', x: ch.x, y: ch.y, r: 8, maxR: 48, color: '#57534e', life: 0.35, maxLife: 0.35, lineW: 2 });
        }
      });
      const chosen = room.chests[idx];
      const pLv = player ? (player.level || 1) : 1;
      const isHighStar = (idx === room.winningChestIdx);
      let rolledStar = 1;
      if (pLv >= 40) {
        // Lv.40+ Three-Chest Rule: 1 of 3 chests has 10% chance for 5★, else 4★
        rolledStar = (isHighStar && Math.random() < 0.10) ? 5 : 4;
      } else {
        // Below Lv.40: capped at 4★ (2 chests = curMaxStar, 1 chest = curMaxStar + 1 up to 4★)
        const baseStar = Math.min(4, getMaxUnlockedStar(pLv));
        rolledStar = isHighStar ? Math.min(4, baseStar + 1) : baseStar;
      }
      const itemId = rollEquipIdByExactStar(rolledStar);
      const def = getItemDef(itemId);
      const sm = STAR_META[def.star];
      const rolledAffixes = def.star >= 5 ? rollItemAffixes(def) : null;
      const res = addItemToStash(itemId, 0, rolledAffixes);
      SFX.upgrade(); addShake(isHighStar ? 7 : 4);
      vfx.push({ type: 'ring', x: chosen.x, y: chosen.y, r: 10, maxR: isHighStar ? 130 : 95, color: sm.color, life: 0.55, maxLife: 0.55, lineW: 4 });
      addParticles(chosen.x, chosen.y, sm.color, isHighStar ? 24 : 15, 190, { kind:'shard' });
      if (res.ok) {

        showBanner(`秘藏开启 · 获得 ${sm.label} ${def.name}${def.star >= 5 ? '（3条专属词条 · 已自动锁定）' : ''}`, 2.4);
      } else {
        spawnGroundEquipDrop(chosen.x, chosen.y + 24, itemId, 0.35, 0, rolledAffixes);

        showBanner(`行囊已满 · ${sm.label} ${def.name} 落于脚下`, 2.2);
      }
    } else if (type === 'stairs') {
      if (isCoopGuest()) {
        coopSend({ type: 'req_stairs' });
        showBanner('已请求房主登阶前往下一层…', 1.6);
        return;
      }
      advanceToNextFloor();
    }
    updateHUD();
  }

  function advanceToNextFloor(syncedPayload = null) {
    closePane();
    if (syncedPayload) {
      currentFloor = syncedPayload.floorNum || (currentFloor + 1);
      const mt = MOUNTAINS[currentMountainIdx];
      playJianghuTransition(mt.seal, mt.name, `第 ${currentFloor} 层 · ${mt.layerTitles[currentFloor - 1] || '深山幽境'}`, () => {
        applySyncedDungeon(syncedPayload);
        player.downed = false; player.hp = player.maxHp;
      state='playing';syncClassControls();showBanner(mt.name+' · 第'+currentFloor+'层',1.8);persistActiveSlot();
      });
      return;
    }
    currentFloor++;
    const mt = MOUNTAINS[currentMountainIdx];
    playJianghuTransition(mt.seal, mt.name, `第 ${currentFloor} 层 · ${mt.layerTitles[currentFloor - 1] || '深山幽境'}`, () => {
      generateDungeonFloor(currentMountainIdx, currentFloor);
      player.downed = false; player.hp = player.maxHp;
      if (isCoopHost()) coopSend({ type: 'sync_floor', payload: serializeDungeonPayload() });
      state='playing';syncClassControls();showBanner(mt.name+' · 第'+currentFloor+'层',1.8);persistActiveSlot();
    });
  }

  // =========================================================================
  // --- XUAN-PAPER JIANGHU INK-WASH CANVAS RENDERER (Matched to v0.0.4.8!)
  // =========================================================================
  function drawCharEntity(x, y, r, char, color, strokeColor, glow = 0, fontScale = 1.25) {
    ctx.save();
    if (glow > 0) { ctx.shadowColor = 'rgba(22, 19, 16, 0.42)'; ctx.shadowBlur = Math.min(14, glow); }
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(22, 19, 16, 0.92)'; ctx.fill();
    ctx.lineWidth = 2.4; ctx.strokeStyle = strokeColor || color; ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = color;
    if(char){
      ctx.font='16px '+FONT_JH;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(char,x,y);
    }else {
    ctx.beginPath();ctx.moveTo(x,y-r*.74);ctx.lineTo(x+r*.6,y);
    ctx.lineTo(x,y+r*.74);ctx.lineTo(x-r*.6,y);ctx.closePath();ctx.fill();
    }
    ctx.restore();
  }

  // Room textures and actor pose sheets.
  const inkCells = {
    props:[4,320,304], floors:[4,432,432], gates:[2,768,336], mountains:[2,672,336], actors:[5,128,80]
  };
  function inkTile(name,id,x,y,w,h) {
    const img=ASSET_IMGS[name];
    if (!isAssetReady(img)) return false;
    const [cols,sw,sh]=inkCells[name];
    ctx.drawImage(img,id%cols*sw,Math.floor(id/cols)*sh,sw,sh,Math.round(x),Math.round(y),w,h);
    return true;
  }
  // Keep combat in world coordinates. Only the stage is projected; UI and inputs stay flat.
  // Project the world only. UI and screen-space controls remain orthographic.
  const bambooView=()=>!!dungeon&&!atHome();
  const aspectX=()=>dungeon?1.53:4/3;
  const tilt=.148;
  let gardenZoom=1, projected=null;
  const worldZoom=()=>atHome()?yardZoom():bambooView()?gardenZoom:Math.max(.78,Math.min(2.4,viewW/965,viewH/663));
  function sizeStage(){
    projected=null;syncProjection();
  }
  function syncProjection(){
    const active=bambooView();
    if(active===projected)return;
    projected=active;
    const pad=active ? .044 : 0,dx=Math.ceil(viewW*pad),dy=Math.ceil(viewH*pad);
    const w=viewW+2*dx,h=viewH+2*dy;
    stage.width=Math.round(w*dpr);stage.height=Math.round(h*dpr);
    Object.assign(stage.style,{width:w+'px',height:h+'px',left:-dx+'px',top:-dy+'px',
      transform:active?'matrix3d(1,0,0,0,0,1,0,'+(-tilt/viewH)+',0,0,1,0,0,0,0,1)':''});
    ctx.setTransform(dpr,0,0,dpr,dx*dpr,dy*dpr);
  }
  // Terrain, crossings and combat use the same camera and the same world origin.
// Recolour once per mountain, keeping the original pixel values on ink outlines and lamps.
const landscapeSheets=new Map();
function seasonAtlas(key){
 const i=currentMountainIdx;
 if(!atHome()&&i>0){
  const dedicated=ASSET_IMGS[`${key}_${i}`];
  if(isAssetReady(dedicated)){
   if(key!=='banks')return dedicated;
   const entry=landscapeSheets.get(key);if(entry?.i===i&&entry.custom)return entry.img;
   const img=document.createElement('canvas'),w=img.width=dedicated.naturalWidth,h=img.height=dedicated.naturalHeight;
   const g=img.getContext('2d');g.drawImage(dedicated,0,0);
   try{
    const pic=g.getImageData(0,0,w,h),d=pic.data;
    for(let y=857;y<h;y++)for(let x=0,j=y*w*4;x<w;x++,j+=4){
     if(!d[j+3])continue;
     const q=Math.min(1,x/100,(1560-x)/100,(y-857)/75,(1537-y)/86);
     d[j+3]*=Math.max(0,q*q*(3-2*q));
    }
    g.putImageData(pic,0,0);landscapeSheets.set(key,{i,custom:true,img});return img;
   }catch{landscapeSheets.set(key,{i,custom:true,img:dedicated});return dedicated}
  }
 }
 const source=ASSET_IMGS[key];
 if(!isAssetReady(source)||atHome()||(!i&&key!=='banks'))return source;
 const entry=landscapeSheets.get(key);if(entry?.i===i&&!entry.custom)return entry.img;
 const img=document.createElement('canvas'),w=img.width=source.naturalWidth,h=img.height=source.naturalHeight;
 const g=img.getContext('2d');g.drawImage(source,0,0);
 let pic;
 try{pic=g.getImageData(0,0,w,h)}catch{landscapeSheets.set(key,{i,img:source});return source}
 const d=pic.data,palette=[[1,1,1],[.86,1.02,1.16],[1.04,.90,1.12],[1.14,.98,.78],[1.26,.78,.64]][i];
 const banks=key==='banks';
 for(let y=0;y<h;y++)for(let x=0,j=y*w*4;x<w;x++,j+=4){
  if(!d[j+3])continue;
  if(banks&&y>=857){
   const q=Math.min(1,x/100,(1560-x)/100,(y-857)/75,(1537-y)/86);
   d[j+3]*=Math.max(0,q*q*(3-2*q));
  }
  if(!i)continue;
  const r=d[j],green=d[j+1],b=d[j+2],l=(r+2*green+b)/4;
  const leaf=green>r-3&&green>=b+1;
  const t=leaf&&banks?.98:banks?.6:leaf?.51:.28;
  const frost=i===1?Math.max(0,Math.min(1,(l-46)/110))*(leaf?68:33):0;
  if(leaf&&i===4&&banks){d[j]=l*1.38;d[j+1]=l*.75;d[j+2]=l*.54}
  else{
   d[j]=r*(1-t)+l*palette[0]*t+frost;
   d[j+1]=green*(1-t)+l*palette[1]*t+frost;
   d[j+2]=b*(1-t)+l*palette[2]*t+frost;
  }
 }
 g.putImageData(pic,0,0);landscapeSheets.set(key,{i,img});return img;
}

  function terrainArt(id,x,y,w,h){
    ctx.drawImage(seasonAtlas('banks'),...bankCells[id],x,y,w,h);
  }
  const bankCells={water:[0,0,812,231],shore:[828,0,808,230],forest:[0,244,508,592],
    glade:[0,857,1560,680],shade:[538,272,840,510]};
  function streamBed(halfW,halfH){
    const x0=Math.floor((camera.x-halfW)/406),x1=Math.floor((camera.x+halfW)/406);
    const y0=Math.floor((camera.y-halfH)/174),y1=Math.floor((camera.y+halfH)/174);
    for(let i=x0;i<=x1;i++)for(let j=y0;j<=y1;j++){
      ctx.save();ctx.translate(i*406+203,j*174+87);
      ctx.scale(i%2?-1:1,j%2?-1:1);
      terrainArt('water',-203.5,-87.5,407,175);
      ctx.fillStyle=['#10282155','#10243836','#1e132d3c','#2a1d1334','#2d0d0b3a'][currentMountainIdx]||'#10282155';ctx.fillRect(-203,-87,406,174);
      ctx.restore();
    }
  }
// Small, depth-sorted accents use the same palette on the approach and inside each court.
const seasons=[
 ['#648354','#bdce77','#31734a16'],['#849fbd','#e8faff','#82beec38'],
 ['#b66c29','#ffcf54','#eab6491c'],['#677583','#afd6e3','#374d7644'],['#972d25','#ff7343','#e84b201f']
];
function embroider(r){
 const {x,y,w,h}=r,i=currentMountainIdx,[shade,light,wash]=seasons[i];
 ctx.save();ctx.fillStyle=wash;ctx.fillRect(x,y,w,h);
 const {line,dot}=inkBrush(ctx,1.75);
 for(let j=1;j<=84;j++){
  const f=.5+Math.sin(j*j*89.321+r.id)*.48,u=x+w*f,v=y+(j%2?h-1:1)+(j%2?-1:1)*(6+53*Math.abs(Math.cos(j*31.12+j*j)));
  line(u,v,u+3+j%6,v+(j%3)*2,shade,2);dot(u+2,v,light);
  if(i===1)line(u-j%7,v-1,u+j%15,v-2,'#d4f2ffe0',1);
 }
 ctx.restore();
 for(const side of [-1,1]){
  const X=side===1?x+w-92:x+92,Y=y+40;
  atDepth(Y,()=>{
   ctx.save();ctx.translate(X,Y);ctx.scale(1/aspectX(),1);
   const {line:L,dot:D,ring:R}=inkBrush(ctx,2);
   if(i===3){
    for(let j=-1;j<=1;j++){
     ctx.save();ctx.rotate(j*.36);L(0,0,0,-69,shade,4);L(-2,0,-2,-61,light);L(-12,-48,12,-48,'#be9860',2);
     L(1,-50,1,-66,'#3c2828',2);L(6,-48,9,-30,'#a63f2e',2);ctx.restore();
    }
   }else if(i===2||i===4){
    L(-12,0,12,0,'#3a2923',4);L(0,0,0,-37,'#8c633e',4);
    if(i===2){L(-14,-27,14,-27,'#362720',6);L(-17,-31,17,-31,'#eab858',2);
     for(let j=-1;j<=1;j++)L(j*8,-33,j*9,-56,'#91442a',1);
    }else{L(0,-20,0,-46,'#6e2021',10);L(0,-23,0,-43,light,7);L(-12,-48,12,-48,'#432426',3);L(0,-25,0,-41,'#ffdb88',2)}
    for(let j=0;j<9;j++){
     const t=(elapsedTime*.44+j*.221)%1;
     D(6*Math.sin(8*t+j)-t*12,-54-50*t,i===4?light:'#ecdfcb88',j%2+1);
    }
   }else if(i===1){
    for(let j=-16;j<=16;j++){
 const h=Math.round(24*Math.exp(-((j+6)**2)/15)+15*Math.exp(-((j-6)**2)/10)+7*Math.exp(-(j*j)/118));
 L(j,0,j,-h,j%3?'#7397ac':'#97bcd1',1);L(j,-h,j,-h*.76,light);
}
   }
   ctx.restore();
  });
 }
}
function threshold(c){
 const [a,b]=seasons[currentMountainIdx],across=c.dir==='h';
 ctx.save();
 const {line,dot}=inkBrush(ctx,2);
 for(const side of [-1,1]){
  ctx.save();ctx.translate(c.x+(across&&side>0?c.w:0),c.y+(!across&&side>0?c.h:0));
  if(across)ctx.rotate(Math.PI/2);
  ctx.scale(1,across?side:-side);
  const len=across?c.h:c.w,fade=ctx.createLinearGradient(0,-28,0,30);
  fade.addColorStop(0,'#33271f00');fade.addColorStop(.5,'#33271f88');fade.addColorStop(1,'#33271f00');
  ctx.fillStyle=fade;ctx.fillRect(0,-28,len,58);
  for(let j=0;j<len;j+=28){
   const n=Math.min(len,j+26),y=j%3-2;
   line(j,y,n,y,'#302c29',6);line(j,y-2,n,y-2,'#94876c',4);line(j,y-6,n,y-6,'#c7b68e');
   for(let l=0;l<5;l++)dot(j+l*4,y+Math.sin(l*17+j)*15,l%2?a:b);
  }
  ctx.restore();
 }
 ctx.restore();
}
function soundCheck(e,room,units){
 if(e.alerted||major(e))return;
 for(const u of units){
  if((u===player?dungeon.currentRoomId:u.roomId)!==room.id)continue;
  const k=u.kit,swift=k?.evade||u.artPose?.id===16,hard=k?.loud>elapsedTime||u.loud;
  const rustle=u.isStealth||u.shroud||k?.shroud||u.curActualSpeed<=1?0:u.isQinggong?.66:1;
  const scale=hard?1.6:swift?1.28:rustle;
  const radius=(isPointInBambooCover(u.x,u.y,room)?15:({soldier:28,archer:32,shield:25})[e.type]||28)*PX_PER_UNIT*scale;
  if(distance(e,u)>radius||!scale)continue;
  investigate(e,u);break;
 }
}
function investigate(e,u){
 if(!(e.heardTimer>0))SFX.sheathClick();
 e.heardTimer=2.5;e.chatTimer=e.patrolWait=0;e.chatText='';
 e.investigateX=u.x;e.investigateY=u.y;e.facingAngle=direction(e,u);
}

  function terraceGround({x,y,w,h,cx,cy,id}){
    const bottom=y+h,t=elapsedTime;
    const scale=Math.max(1,w/760);
    const gladeW=(w+312),gladeH=gladeW*.672;
    ctx.save();ctx.translate(cx-gladeW/2,y-gladeH*.618);ctx.scale(gladeW/1560,gladeH/680);
    // Move from the distant bank to the close-up river as the player crosses.
    const vista=Math.min(1,Math.max(0,(camera.y-y+205)/234));
    ctx.globalAlpha=vista*vista*(3-2*vista);
    terrainArt('glade',0,0,1560,680);
    const {dot,line}=inkBrush(ctx,2);
    for(let i=0;i<34*effectDensity();i++){
      const f=(t*1.24+i*.383)%1,u=1192+24*Math.sin(i*32),v=177+161*f;
      ctx.globalAlpha=vista*.46*Math.sin(f*Math.PI);
      line(u,v,u+1,v+8+i%21,'#fff9db',i%2+1);
      const s=(t*.39+i*.43)%1,bx=391-54*s+Math.sin(i*24)*36,by=269+92*s;
      ctx.globalAlpha=vista*.44*Math.sin(s*Math.PI);
      line(bx,by,bx+17,by-2,'#fffde8',2);
      dot(u+Math.sin(i)*36,373+s*12,'#fffbe2',2);
    }
    ctx.restore();
    for(const side of [-1,1]){
      const edge=cx+side*w/2;
      ctx.save();ctx.translate(edge,y);
      ctx.scale(side,1);ctx.rotate(-Math.PI/2);
      terrainArt('shore',-h-28,-16,h+42,144);
      ctx.restore();
      for(let i=0;i<4;i++){
        const u=edge+side*(76+Math.cos(i+id)*20),v=y+34+i*h*.304;
        ctx.save();ctx.translate(u,v);standUpright(u,v);
        ctx.transform(side,0,Math.sin(t*.71+id+i)*.017,1,0,0);
        ctx.globalAlpha=.86;terrainArt('forest',-71,-230,143*scale,242);
        ctx.restore();
      }
    }
    const n=Math.ceil(w/386);
    for(let j=0;j<n;j++){
      const width=(w+40)/n;
      ctx.save();ctx.translate(x-20+width*(j+.5),bottom-6);
      ctx.scale(j%2?-1:1,1);terrainArt('shore',-width/2-17,0,width+34,142+17*Math.sin(j*3.7+id));ctx.restore();
    }
  }
  function terraceFocus(dt){
    const room=findRoomContaining(player.x,player.y);
    const zoomFor=r=>Math.min(viewW/(r.w*1.72),viewH/(r.h*1.72));
    // Follow the player to the doorway before matching the next room's zoom.
    let z=gardenZoom;
    if(room)z=zoomFor(room);
    else{
      const c=dungeon.corridors.find(p=>player.x>=p.x-8&&player.x<=p.x+p.w+8&&player.y>=p.y-8&&player.y<=p.y+p.h+8);
      if(c){
        const a=dungeon.rooms[c.aId],b=dungeon.rooms[c.bId];
        const f=c.dir==='h'?(player.x-c.x)/c.w:(player.y-c.y)/c.h;
        const r=c.dir==='h'?a.cx<b.cx:a.cy<b.cy;
        const k=Math.max(0,Math.min(1,r?f:1-f)),s=k*k*(3-2*k);
        z=zoomFor(a)*(1-s)+zoomFor(b)*s;
      }
    }
    gardenZoom+=(z-gardenZoom)*Math.min(1,dt*6);
    if(!room)return player;
    const dx=player.x-room.cx,dy=player.y-room.cy;
    const t=Math.min(1,Math.max(Math.abs(dx)*2/room.w,Math.abs(dy)*2/room.h));
    const u=Math.min(1,Math.max(0,(t-.45)/.55));
    const follow=dungeon.lockedRoomId==null?u*u*(3-2*u):.12*u;
    return {x:room.cx+dx*follow,y:room.cy+dy*follow-room.h*.20*(1-follow)};
  }

  function resetCourtyardCamera(){
    if(bambooView())Object.assign(camera,terraceFocus(1));
  }
  function standUpright(x,y){
    // Cancel the local shear of the ground plane at a sprite's feet.
    const k=tilt*worldZoom()/viewH;
    ctx.transform(1,0,-k*(x-camera.x),1-k*(y-camera.y),0,0);
  }
  function cursorInWorld(){
    const dx=mouse.x-viewW/2,dy=mouse.y-viewH/2;
    const z=worldZoom()*(bambooView()?1+tilt*dy/viewH:1);
    return {x:camera.x+dx/(z*aspectX()),y:camera.y+dy/z};
  }
  function dragAngle(dx,dy){
    if(!bambooView()||!player)return Math.atan2(dy,dx/aspectX());
    const k=tilt*worldZoom()/viewH;
    return Math.atan2(dy*(1-k*(player.y-camera.y)),dx/aspectX()-k*(player.x-camera.x)*dy);
  }
  function driftingLeaves(g){
    g.save();
    const t=elapsedTime,b=inkBrush(g,viewH>570?2:1);
    for(let j=0;j<17*effectDensity();j++){
      const f=(j*.62+t*(.057+j%4*.009))%1;
      const x=viewW*((.31*j+.21*f+.04*Math.sin(t+j))%1),y=f*viewH;
      const l=6+viewH*.006,a=t*2+j;
      g.globalAlpha=.72*Math.sin(Math.PI*f);
const [deep,bright]=seasons[atHome()?4:currentMountainIdx];
if(!atHome()&&currentMountainIdx===1){b.dot(x,y,bright,2);b.line(x-3,y,x+3,y,bright);b.line(x,y-3,x,y+3,bright)}
else if(!atHome()&&currentMountainIdx===3){b.line(x,y,x+l*4,y+2,'#d5e9ff55',1)}
else {b.line(x,y,x+l*Math.cos(a),y+5*Math.sin(a),deep,2);
b.line(x,y,x+l*.75*Math.cos(a),y+4*Math.sin(a),bright)}
    }
    g.restore();
  }
  const gardenArt={
    gate:[0,0,624,320],steps:[0,320,256,80],lantern:[624,0,80,176],
    crate:[708,0,64,72],rock:[780,0,200,176],leaves:[991,0,240,224],
    post:[708,86,48,94],rail:[266,324,138,70],stone:[411,324,388,59],
    wall:[627,180,106,170],track:[743,180,186,102],side:[934,181,27,158],
    moss:[1110,260,159,135],spray:[979,225,125,108],paving:[0,407,1280,484]
  };
  function fragment(name,x,y,w,h){
    ctx.drawImage(seasonAtlas('terrace'),...gardenArt[name],x,y,w,h);
  }
  function uprightArt(name,x,y,w,h,flip=false){
    ctx.save();ctx.translate(x,y);standUpright(x,y);
    if(flip)ctx.scale(-1,1);
    fragment(name,-w/2,-h,w,h);ctx.restore();
  }
  function groundShade(x,y,rx,ry){
    ctx.save();ctx.translate(x,y);ctx.scale(rx,ry);
    const shade=ctx.createRadialGradient(0,0,.15,0,0,1);
    shade.addColorStop(0,'#172116a6');shade.addColorStop(1,'#18241200');
    ctx.fillStyle=shade;ctx.fillRect(-1,-1,2,2);ctx.restore();
  }
  function woodenBox(o){
    const r=findRoomContaining(o.x,o.y);
    const stacked=r&&o.y<r.cy,sign=stacked?Math.sign(r.cx-o.x):1;
    groundShade(o.x-3,o.y+14,stacked?47:29,14);
    atDepth(o.y+15,()=>{
      if(stacked){
        uprightArt('crate',o.x-sign*13,o.y-2,34,55);
        uprightArt('crate',o.x-sign*11,o.y-34,31,49);
      }
      uprightArt('crate',o.x+(stacked?sign*9:0),o.y+17,36,58,sign<0);
    });
  }
  function balustrade(x,y,len,h=49){
    const n=Math.ceil(len/94);
    for(let i=0;i<n;i++)fragment('rail',x+i*len/n,y-h*.75,len/n+1,h*.75);
    for(let i=0;i<=n;i++)uprightArt('post',x+i*len/n,y+3,h*.31,h);
  }
  function sideFence(x,y,h){
    const n=Math.ceil(h/99);
    ctx.fillStyle='#33281f';ctx.fillRect(x-5,y-18,10,h+19);
    ctx.fillStyle='#76543e';ctx.fillRect(x-3,y-25,6,h+18);
    ctx.fillStyle='#b69069';ctx.fillRect(x-2,y-25,1.8,h+18);
    for(let i=0;i<=n;i++)uprightArt('post',x,y+i*h/n,15,50);
  }
  function stonePath(c){
    const {x,y,w,h}=c;
    if(c.dir==='h'&&isAssetReady(ASSET_IMGS.bridge)){
      const img=seasonAtlas('bridge');
      ctx.drawImage(img,0,412,2304,452,x-3,y-8,w+6,h+28);
      const n=Math.max(2,Math.round(w/147));
      for(let i=0;i<n;i++){
        ctx.drawImage(img,390,0,768,466,x+i*w/n,y-121,w/n+1,131);
      }
      atDepth(y+h+2,()=>balustrade(x,y+h,w,37));return;
    }
    if(c.dir==='h'){fragment('paving',x,y,w,h);return}
    const stones=Math.ceil(h/425);
    for(let i=0;i<stones;i++)ctx.drawImage(seasonAtlas('terrace'),502+i*91,407,238,484,x-2,y+i*h/stones,w+4,h/stones+1);
    const shadows=ctx.createLinearGradient(x,y,x+w,y);
    shadows.addColorStop(0,'#112218ce');shadows.addColorStop(.23,'#29402238');
    shadows.addColorStop(.72,'#29402238');shadows.addColorStop(1,'#112218ce');
    ctx.fillStyle=shadows;ctx.fillRect(x,y,w,h);
    for(let i=32;i<h;i+=63){
      fragment('moss',x-8,y+i-24,46,59);fragment('moss',x+w-38,y+i,52,71);
    }
    for(const s of [-1,1]){
      const edge=x+(s===1?w:0);
      if(isAssetReady(ASSET_IMGS.banks)){
        ctx.save();ctx.translate(edge,y+h);
        ctx.scale(s,1);ctx.rotate(-Math.PI/2);
        terrainArt('shore',-16,-4,h+32,92);
        ctx.restore();
      }
      sideFence(edge,y,h);
      for(let j=47;j<h-45;j+=103){
        const drift=14*Math.sin(j*.031+s);
        uprightArt('spray',edge+s*(45+drift),y+j,93,149+drift,s>0);
        if(isAssetReady(ASSET_IMGS.banks)){
          const bx=edge+s*(91+drift),by=y+j+40;
          ctx.save();ctx.translate(bx,by);standUpright(bx,by);ctx.scale(-s,1);
          ctx.globalAlpha=.8;terrainArt('forest',-67,-143,139,172+drift);ctx.restore();
        }
        uprightArt('spray',edge+s*(31+Math.sin(j)*10),y+j+49,69,123,s<0);
        if(j===47)uprightArt('lantern',edge+s*13,y+j,25,87);
      }
    }
  }
  function paintTerrace(r){
    const {x,y,w,h,cx,cy}=r,bottom=y+h,layout=r.layout||0;
    const links=dungeon.corridors.filter(c=>c.aId===r.id||c.bId===r.id);
    const north=links.some(c=>c.dir==='v'&&c.y<cy),south=links.some(c=>c.dir==='v'&&c.y>cy);
    const entrance=r.type==='spawn',grand=r.type==='boss';
    const gateW=Math.min(w*.655,402),gateH=Math.min(h*.61,322);
    const rearGap=north?gateW*.431:0;
    ctx.save();
    if(layout%2&&!entrance){ctx.translate(cx*2,0);ctx.scale(-1,1)}
    fragment('paving',x,y,w,h);
    if(grand&&currentFloor===3)arenaFloor(currentMountainIdx,x,y,w,h);
    else if(isAssetReady(ASSET_IMGS.summit)&&!entrance){
      const m=currentMountainIdx,sx=m%2*768+246,sy=Math.floor(m/2)*341+32;
      const ms=Math.min(w*.56,h*.72);
      ctx.save();ctx.globalAlpha=grand?.52:.26;
      ctx.drawImage(ASSET_IMGS.summit,sx,sy,276,276,cx-ms/2,cy-ms/2,ms,ms);
      ctx.restore();
    }
    if(isAssetReady(ASSET_IMGS.banks))terrainArt('shade',x,y,w,h);
    ctx.restore();
    weatheredEdge(r,links);
embroider(r);
    const shade=ctx.createLinearGradient(x,y,x,y+95);
    shade.addColorStop(0,'#1c261cb0');shade.addColorStop(1,'#24332600');
    ctx.fillStyle=shade;ctx.fillRect(x,y,w,95);
    for(const s of [-1,1]){
      const edge=cx+s*w/2,sideExit=links.some(c=>c.dir==='h'&&Math.sign(c.x-cx)===s);
      const rim=ctx.createLinearGradient(edge,y,edge-s*61,y);
      rim.addColorStop(0,'#24341ec9');rim.addColorStop(1,'#263d2300');
      ctx.fillStyle=rim;ctx.fillRect(edge,y,-s*61,h);
      const half=w/2;
      const start=s<0?x:cx+rearGap,length=half-rearGap;
      if(!north&&(layout===1||layout===3||grand)){
        const count=Math.ceil(length/75);
        for(let j=0;j<count;j++)fragment('wall',start+j*length/count,y-115,length/count+1,117);
        roomProp(grand?14:7,cx+s*half*.53,y+12,64,84);
      }else balustrade(start,y+3,length,grand?72:61);
      if(sideExit){sideFence(edge,y,h/2-66);sideFence(edge,cy+66,h/2-66)}
      else sideFence(edge,y,h);
      for(let i=0;i<7;i++){
        const f=(i+.45)/7;
        if(sideExit&&Math.abs(f-.5)*h<99)continue;
        ctx.save();ctx.translate(edge,y+h*f);ctx.scale(-s,1);
        ctx.globalAlpha=.68;fragment('moss',-2,-51,67,115);ctx.restore();
      }
      const lampY=cy+(sideExit?110:20);
      groundShade(edge-s*5,lampY,25,13);
      atDepth(lampY,()=>uprightArt('lantern',edge-s*3,lampY,32,110,s>0));
      const u=edge-s*46,v=y+Math.min(h*.19,81);
      groundShade(u,v-9,85,36);
      atDepth(v-11,()=>{
        uprightArt('rock',u,v-6,86,117,s>0);
        uprightArt('rock',u-s*23,v,48,58,s<0);
      });
      if(!entrance&&(layout===2||layout===3||grand))roomProp(14,edge-s*91,y+11,66,117);
      const lip=south?66:0;
      const cuts=Math.ceil((half-lip)/166);
      for(let j=0;j<cuts;j++)fragment('stone',(s<0?x:cx+lip)+j*(half-lip)/cuts,bottom-2,(half-lip)/cuts+1,40);
      const len=south?half-66:half;

      atDepth(bottom+5,()=>{
        balustrade(s<0?x:edge-len,bottom+3,len,48);
        ctx.save();ctx.translate(edge,bottom+54);ctx.scale(-s,1);
        ctx.transform(1,0,.035*Math.sin(elapsedTime*1.35+s),1,0,0);
        fragment('leaves',-65,-176,143,187);ctx.restore();
      });
      if(!entrance&&layout%2)roomProp(layout===3?3:7,edge-s*33,bottom-35,49,69);
    }
    if(north){
      groundShade(cx,y+2,gateW/2,26);
      ctx.save();
      ctx.globalAlpha=.64;
      fragment('track',cx-66,y-148,132,127);
      for(let i=0;i<6;i++){
        ctx.globalAlpha=(6-i)*.072;
        ctx.fillStyle='#1c281c';ctx.fillRect(cx-66,y-23-i*22,132,24);
      }
      ctx.restore();
      fragment('steps',cx-79,y-37,158,53);
      atDepth(y+2,()=>{
        ctx.save();
        // The lintel gives way only while a player is directly behind it.
        let obscured=0;
        const check=unit=>{
          const d=(y-unit.y)/gateH;
          if(Math.abs(unit.x-cx)<gateW*.46)obscured=Math.max(obscured,Math.min(1,(d-.23)*6,(1.12-d)*6));
        };
        check(player);for(const unit of allies.values())check(unit);
        ctx.globalAlpha=1-.65*obscured;
        if(grand&&isAssetReady(ASSET_IMGS.bossGate)){
          ctx.translate(cx,y+9);standUpright(cx,y+9);
          ctx.drawImage(ASSET_IMGS.bossGate,-gateW/2,-gateH,gateW,gateH);
        }else uprightArt('gate',cx,y+9,gateW,gateH);
        ctx.restore();
      });
    }
    if(grand||!north&&layout===2){
      ctx.save();ctx.globalAlpha=.15;
      inkTile('floors',grand?11:4,x,y,w,h);ctx.restore();
    }
  }

  function landscape() {
    if(dungeon){ctx.fillStyle='#293e35';ctx.fillRect(-viewW*.1,-viewH*.1,viewW*1.2,viewH*1.2);return}
    const img=loadAssetImage('ridge'+currentMountainIdx,'assets/ink/ridge'+currentMountainIdx+'.webp');
    const w=Math.max(viewW,viewH*2);
    const x=(viewW-w)/2,y=(viewH-w/2)/2;
    ctx.imageSmoothingEnabled=false;
    if(isAssetReady(img))ctx.drawImage(img,x,y,w,w/2);
    else inkTile('mountains',currentMountainIdx,x,y,w,w/2);
    ctx.fillStyle='rgba(14,24,24,.29)';ctx.fillRect(x,y,w,w/2);
  }
  function scenery(name,x,y,w,h,alpha=1){
    const img=ASSET_IMGS[name];
    if(!isAssetReady(img))return false;
    ctx.save();ctx.globalAlpha*=alpha;ctx.imageSmoothingEnabled=true;
    ctx.drawImage(img,x,y,w,h);ctx.restore();return true;
  }

  const upright=[];
  function atDepth(y,paint){upright.push({y,paint})}
  function roomProp(id,x,y,w,h,opacity=1){
    const height=id===13?45:Math.max(w,h);
    atDepth(y,()=>{
      const behind=a=>a&&a.y+(a.r||15)*.89<y&&y-a.y<height+12&&Math.abs(a.x-x)<w*.5+15;
      ctx.save();ctx.globalAlpha=opacity;
      if(behind(player))ctx.globalAlpha*=.4;
      else for(const ally of allies.values())if(behind(ally)){ctx.globalAlpha*=.4;break}
      prop(id,x,y,w,h);
      ctx.restore();
    });
  }
  function drawWalkway(c){
    if(bambooView() && isAssetReady(ASSET_IMGS.terrace))return stonePath(c);
    const {x,y,w,h}=c,horizontal=c.dir==='h',tex=ASSET_IMGS.gallery;
    ctx.save();ctx.translate(x,y);ctx.imageSmoothingEnabled=false;
    const rect=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(Math.round(x),Math.round(y),Math.ceil(w),Math.ceil(h))};
    rect(-7,-5,w+14,h+14,'#281d18');
    rect(0,0,w,h,'#80462e');
    ctx.save();ctx.beginPath();ctx.rect(0,0,w,h);ctx.clip();
    if(isAssetReady(tex)){
      if(horizontal){ctx.translate(0,h);ctx.rotate(-Math.PI/2)}
      for(let i=0;i<(horizontal?w:h);i+=144)ctx.drawImage(tex,0,i,132,144);
    }
    ctx.restore();
    const shade=['#2a493225','#c0ecff3c','#27074c29','#e6933522','#a1190024'][currentMountainIdx];
    rect(0,0,w,h,shade);
    const post=(x,y,light)=>{
      rect(x-7,y-35,14,37,'#281e20');rect(x-5,y-34,10,34,'#753527');
      rect(x-3,y-33,3,33,'#b56337');rect(x-8,y-5,16,6,'#483735');
      rect(x-8,y-5,16,2,'#96774d');rect(x-8,y-38,16,7,'#211e20');
      rect(x-6,y-37,12,4,'#927253');rect(x-4,y-37,8,2,'#dfbf84');
      if(light){
        rect(x-2,y-56,4,18,'#34201d');rect(x-8,y-57,16,15,'#401b1d');
        rect(x-6,y-56,12,13,'#b03821');rect(x-4,y-54,8,9,'#f4893b');rect(x-2,y-54,3,8,'#ffe4a1');
        rect(x-7,y-60,14,4,'#373434');rect(x-4,y-61,8,2,'#d4ae65');
      }
    };
    if(horizontal){
      const n=Math.ceil(w/82);
      rect(0,-31,w,36,'#452520');rect(0,-28,w,23,'#a04e31');
      for(let i=0;i<w-9;i+=13)rect(i,-24,9,16,'#351d1b');
      for(let dy of [-31,-5,h-4,h+3]){
        rect(0,dy,w,5,'#49282a');rect(0,dy,w,2,'#e4b774');
      }
      for(let i=0;i<=n;i++)post(9+(w-18)*i/n,0,i%2===0);
      for(let i=0;i<4;i++)rect(0,i*5,w,5,'#220e0822');
    }else{
      for(const side of [-1,1]){
        const sx=side<0?-6:w+6;
        rect(sx-6,0,12,h,'#281719');rect(sx-4,0,8,h,'#8c4432');rect(sx-3,0,2,h,'#deab5e');
        rect(side<0?0:w-8,0,8,h,'#2d171841');
        const n=Math.max(1,Math.floor(h/78));
        for(let i=0;i<n;i++)post(sx,Math.round((i+.77)*h/n),i%2===0);
      }
    }
    ctx.restore();
  }
  function dressRoom(r,m){
    const {x,y,w,h,cx,cy}=r;
    const seed=r.id*31+currentFloor*5+m;
    const {line,dot}=inkBrush(ctx,1.6);
    const hue=['#70814c','#daeffb','#896688','#b47238','#ac3926'][m];
    for(let j=0;j<6;j++){
      const u=cx+(j%2?1:-1)*(w*.31+Math.sin(seed+j*77)*w*.08);
      const v=cy+((j%3)-1)*(h*.35)+Math.sin(seed*4+j)*19;
      ctx.save();ctx.globalAlpha=.72;
      for(let k=0;k<12;k++){
        const a=seed+4*k+j,xx=u+Math.cos(a)*k*3,yy=v+Math.sin(3*a)*k*1.8;
        if(m===1){dot(xx,yy,hue,2);dot(xx-2,yy+1,ivory)}
        else{line(xx,yy,xx+5*Math.cos(a),yy+4*Math.sin(a),hue,2);dot(xx,yy,k%2?'#ecd088':'#483327')}
      }
      ctx.restore();
    }
    // Flank ornaments leave every door, altar and interactive chest accessible.
    for(const s of [-1,1]){
      const side=cx+s*(w/2-24);
      roomProp(14,side,y+h*.27,50,71);
      roomProp(7,side,y+h*.81,42,54);
      const pair=[[3,7],[1,2],[11,7],[3,6],[4,2]][m];
      const turn=(seed+(s>0?1:0))%3;
      roomProp(pair[turn%2],side-s*31,y+h-30,turn?57:43,turn?64:51);
      if(turn!==1)roomProp(7,side-s*55,y+h-19,30,37);
      if(!turn&&r.type!=='boss')roomProp(6,side-s*51,y+29,74,54);
    }
  }
  function grove(o){
    const img=(currentMountainIdx>0&&isAssetReady(ASSET_IMGS[`grove_${currentMountainIdx}`]))?ASSET_IMGS[`grove_${currentMountainIdx}`]:ASSET_IMGS.grove;
    atDepth(o.y+21,()=>{
      const hidden=(a)=>a&&Math.hypot(a.x-o.x,a.y-o.y)<o.r+13;
      ctx.save();ctx.globalAlpha=hidden(player) ? .42:1;ctx.imageSmoothingEnabled=false;
      if(isAssetReady(img)){
        if(bambooView()){
          ctx.translate(o.x,o.y+22);standUpright(o.x,o.y+22);
          ctx.transform(1,0,.019*Math.cos(elapsedTime*1.7+o.x),1,0,0);
          ctx.drawImage(img,-35,-121,70,122);
        }else ctx.drawImage(img,o.x-45,o.y-99,90,127);
      }
      else prop(0,o.x,o.y+23,118,122);
      ctx.restore();
    });
  }
  function scatterBox(r,o,coins,potion){
    if(!o||o.broken)return;
    o.broken=true;
    const {x,y}=o;
    SFX.heavySwing();
    addParticles(x,y-12,'#b87839',14,115,{kind:'shard'});
    drops.push({type:'cash',value:coins,x:x-10,y:y+10,life:90,pickupDelay:.12});
    if(potion)drops.push({type:'potion',x:x+14,y:y+4,life:90,pickupDelay:.12});
  }
  function smashBox(r,id){
    const o=r?.obstacles?.find(o=>o.kind==='supply'&&o.id===id);
    if(!o||o.broken)return;
    const coins=9+currentMountainIdx*2+Math.floor(Math.random()*7),potion=Math.random()<.24;
    scatterBox(r,o,coins,potion);
for(const e of enemies)if(r.id===e.roomId&&!major(e)&&!e.alerted&&distance(o,e)<43*PX_PER_UNIT)investigate(e,o);
    if(isCoopHost())coopSend({type:'supply_drop',room:r.id,id,coins,potion});
  }
  function hitBoxes(shape){
    const r=dungeon?.rooms[dungeon.currentRoomId];
    if(!r)return;
    for(const o of r.obstacles||[]){
      if(o.kind!=='supply'||o.broken||!inZone(shape,o,o.r))continue;
      if(isCoopGuest())coopSend({type:'supply_hit',room:r.id,id:o.id});
      else smashBox(r,o.id);
    }
  }
  function drawLoot(d){
    const bob=Math.round(3*Math.sin(elapsedTime*4+d.x));
    ctx.save();ctx.translate(d.x,d.y);ctx.scale(1/aspectX(),1);
    ctx.fillStyle='#29161469';ctx.fillRect(-11,6,22,5);ctx.translate(0,bob-5);
    if(d.type==='cash'){
      for(const [x,y] of [[-6,2],[3,-3]]){
        const {ring}=inkBrush(ctx,1.5);
        ctx.fillStyle='#703922';ctx.fillRect(x-6,y-7,14,16);ctx.fillRect(x-8,y-5,18,12);
        ring(x,y,6,'#edb656',1,2);ring(x,y,4,'#ffd780');
        ctx.fillStyle='#482720';ctx.fillRect(x-1,y-1,4,4);
      }
    }else if(isAssetReady(ASSET_IMGS.elixir))ctx.drawImage(ASSET_IMGS.elixir,-16,-16,32,32);
    else seal(ctx,0,0,'药');
    ctx.restore();
  }
  function nearWalkway(x,y,w,h){
    const near=a=>a&&a.x>x-31&&a.x<x+w+31&&a.y>y-18&&a.y<y+h+64;
    if(near(player))return true;
    for(const ally of allies.values())if(near(ally))return true;
    return false;
  }

  function floorTile(id,x,y,w,h){
    const img=loadAssetImage('floor'+id,'assets/ink/floor-'+id+'.webp');
    ctx.save();ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
    if(isAssetReady(img)){
      // Keep the central floor engraving proportional and extend only the margins.
      if([4,7,11].includes(id)&&aspectX()>1.01){
        const inset=id===11 ? .071:.12;
        const a=img.width*inset, b=w*(1-(1-2*inset)/aspectX())/2;
        ctx.drawImage(img,0,0,a,img.height,x,y,b+.25,h);
        ctx.drawImage(img,a,0,img.width-2*a,img.height,x+b,y,w-2*b,h);
        ctx.drawImage(img,img.width-a,0,a,img.height,x+w-b-.25,y,b+.25,h);
      }else ctx.drawImage(img,x,y,w,h);
    }
    else inkTile('floors',id,x,y,w,h);
    ctx.restore();
  }
  function prop(id,x,y,w,h=w) {
    const ax=aspectX(),rail=id===13;
    if(rail&&w*ax>170){
      const n=Math.ceil(w*ax/165);
      for(let i=0;i<n;i++)prop(id,x-w/2+(i+.5)*w/n,y,w/n+2,h);
      return;
    }
    const width=rail?w:Math.max(w,h*1.05)/ax;
    const height=rail?h*2.5:width*ax*304/320;
    const footprint=width*([4,14].includes(id) ? .21:id===7 ? .29:.44);
    ctx.save();ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
    if(!rail){
      ctx.save();ctx.translate(x,y-2);ctx.scale(footprint,Math.max(4,height*.114));
      const shade=ctx.createRadialGradient(0,0,0,0,0,1.5);
      shade.addColorStop(0,'#170e0bc9');shade.addColorStop(.6,'#24150f64');shade.addColorStop(1,'#1e160e00');
      ctx.fillStyle=shade;ctx.fillRect(-1.5,-1.5,3,3);ctx.restore();
    }
    if (!inkTile('props',id,x-width/2,y-height,width,height)) {
      ctx.fillStyle='#49382b';ctx.fillRect(x-width*.35,y-height*.48,width*.7,height*.48);
    }
    ctx.restore();
  }
  const floorKinds={spawn:4,spring:5,apothecary:6,furnace:7,bell:8,chest:9,boss:11};
  const roomAltars={spring:8,apothecary:9,bell:11};
  const obstacleArt={bamboo_pot:0,ice_crystal:1,urn:2,sword_stele:3,crimson_pillar:4,lantern:7,screen:6,supply:5};
  function paintRoom(r,m) {
    const {x,y,w,h,cx,cy}=r, royal=r.type==='boss';
    const garden=isAssetReady(ASSET_IMGS.terrace);
    if(garden)paintTerrace(r);else{
    const floor=floorKinds[r.type] ?? (r.id+m+currentFloor)%4;
    ctx.fillStyle=royal?'#4d443b':'#aea58c';ctx.fillRect(x,y,w,h);
    if(m!==0||r.type!=='normal'||!scenery('courtyard',x,y,w,h))floorTile(floor,x,y,w,h);
    if(royal&&currentFloor===3)arenaFloor(m,x,y,w,h);
    if(royal){ctx.fillStyle='rgba(28,26,23,.14)';ctx.fillRect(x,y,w,h);}
    ctx.fillStyle=['#b8c7a122','#d7eeff50','#8969ab2b','#d4853a26','#b1381924'][m];
    ctx.fillRect(x,y,w,h);
    const shade=ctx.createLinearGradient(x,y,x,y+48);
    shade.addColorStop(0,'#1c140eb0');shade.addColorStop(1,'#1c140e00');
    ctx.fillStyle=shade;ctx.fillRect(x,y,w,48);
    ctx.strokeStyle=royal?'#bc8d4e':'#393634';ctx.lineWidth=3;ctx.strokeRect(x+6,y+6,w-12,h-12);
    // Leave the actual openings clear on all four sides.
    const links=dungeon.corridors.filter(c=>c.aId===r.id || c.bId===r.id);
    const north=links.some(c=>c.dir==='v' && c.y<cy);
    const south=links.some(c=>c.dir==='v' && c.y>cy);
    // A continuous rear balustrade replaces false doorways on unconnected walls.
    dressRoom(r,m);
    for (const sign of [-1,1]) {
      const side=sign===1?x+w:x;
      const sideExit=links.some(c=>c.dir==='h' && Math.sign(c.x-cx)===sign);
      // The return walls run along the depth axis. Stack the beams from back to front.
      const post=(yy,hh)=>{
        if(hh<=0)return;
        ctx.save();ctx.translate(side,yy);ctx.scale(-sign,1);
        const count=Math.ceil(hh/92);
        for(const [dx,width,color] of [[-7,14,'#241e1b'],[-5,10,'#67534a'],[-2,5,'#493335'],[3,2,'#a17e58']]){
          ctx.fillStyle=color;ctx.fillRect(dx,-15,width,hh+16);
        }
        for(let j=0;j<=count;j++){
          const base=j*hh/count;
          ctx.fillStyle='#211b19';ctx.fillRect(-8,base-39,16,40);
          ctx.fillStyle='#594042';ctx.fillRect(-5,base-36,10,31);
          ctx.fillStyle='#97705b';ctx.fillRect(2,base-35,2,28);
          ctx.fillStyle='#2b2423';ctx.fillRect(-10,base-43,20,10);
          ctx.fillStyle='#927663';ctx.fillRect(-8,base-42,16,6);
          ctx.fillStyle='#d6bc89';ctx.fillRect(-6,base-41,10,2);
          ctx.fillStyle='#7e6d55';ctx.fillRect(-8,base-5,16,4);
        }
        ctx.restore();
      };
      if(sideExit){post(y,h/2-68);post(cy+68,h/2-68);} else post(y,h);
      const edge=sign===1?cx+68:x;
      const len=w/2-68;
      roomProp(13,edge+len/2,y+h+7,len+3,45);
      const lenNorth=w/2-(north?67:0);
      prop(13,cx+sign*(w-lenNorth)/2,y+5,lenNorth+2,45);
      roomProp(royal?14:m===0?7:m,x+(sign===1?w-24:24),y+27,royal?78:58,royal?110:64);
      if (royal) roomProp(4,cx+sign*(w/2-44),y+h-6,87,124);

    }
    if(!south) roomProp(13,cx,y+h+7,143,45);

    }
    if(r.type==='furnace')atDepth(cy+15,()=>{
      ctx.save();
      if(player.y<cy&&nearWalkway(cx-134,cy-155,268,110))ctx.globalAlpha=.48;
      drawStove(cx,cy);ctx.restore();
    });
    if(Object.hasOwn(roomAltars,r.type))roomProp(roomAltars[r.type],cx,cy+17,108,96,r.used ? .48:1);
    for(const ch of r.chests||[]) if(!ch.vanished) roomProp(ch.opened?15:5,ch.x,ch.y+14,58,52);
    for(const o of r.obstacles||[]) {
      if(o.kind==='stove'||o.kind==='rock')continue;
      if(o.kind==='bamboo'){grove(o);continue}
      if(o.kind==='supply'){
        if(!o.broken){if(garden)woodenBox(o);else roomProp(5,o.x,o.y+16,48,46);}
        continue;
      }
      const id=obstacleArt[o.kind]??5;
      if (o.shape==='rect') {
        const vertical=o.h>o.w;
        if (vertical) {
          for(let j=0;j<3;j++) roomProp(id,o.x+o.w/2,o.y+(j+1)*o.h/3,48,58);
        } else roomProp(id,o.x+o.w/2,o.y+o.h,o.w,56);
      } else {
        const sz=o.r*(id===4?4.7:id===7?3.6:3.45);
        roomProp(id,o.x,o.y+o.r*.75,sz,sz,o.passable ? .68:1);
      }
    }
  }
  function drawDungeonWorld() {
    if(!dungeon)return;
    if(atHome())return drawYard();
    const vis=getDungeonVisibilitySets(), wallT=12;
    const halfW=viewW*.58/(worldZoom()*aspectX()),halfH=viewH*.58/worldZoom();
    const visible=r=>r.x<camera.x+halfW+90 && r.x+r.w>camera.x-halfW-90 && r.y<camera.y+halfH+218 && r.y+r.h>camera.y-halfH-65;
    upright.length=0;
    ctx.save();ctx.imageSmoothingEnabled=false;
    if(bambooView()&&isAssetReady(ASSET_IMGS.banks)){
      streamBed(halfW,halfH);
      for(const r of dungeon.rooms){
        if(r.x>camera.x+halfW+185||r.x+r.w<camera.x-halfW-185||
          r.y>camera.y+halfH+539||r.y+r.h<camera.y-halfH-165)continue;
        terraceGround(r);
      }
    }
if(bambooView()&&currentMountainIdx&&!isAssetReady(ASSET_IMGS[`terrace_${currentMountainIdx}`])){
 const [depth,color]=seasons[currentMountainIdx];
 ctx.save();ctx.fillStyle=currentMountainIdx===1?'#9ccff947':depth+'40';
 ctx.fillRect(camera.x-halfW,camera.y-halfH,halfW*2,halfH*2);ctx.restore();
}
    for (const c of dungeon.corridors) {
      if(!vis.visCorrIds.has(c.id)||!visible(c))continue;
      drawWalkway(c);
    }
    for (const r of dungeon.rooms) {
      if(!visible(r)||(!vis.litRoomIds.has(r.id) && !vis.adjRoomIds.has(r.id)))continue;
      const isBoss=r.type==='boss', isLocked=dungeon.lockedRoomId===r.id;
      if(!bambooView()){ctx.fillStyle='#292620';ctx.fillRect(r.x-wallT,r.y-wallT,r.w+wallT*2,r.h+wallT*2)}
      paintRoom(r,currentMountainIdx);

for(const c of dungeon.corridors)if(vis.visCorrIds.has(c.id)&&visible(c)&&(c.aId===r.id||c.bId===r.id)&&r.id===c.aId)threshold(c);
      if (r.type === 'boss' && r.stairsOpen) {
        ctx.save();
        inkPulse(r.cx,r.cy,46+Math.round(Math.sin(elapsedTime*4)*3),brass);
        ctx.translate(r.cx,r.cy);ctx.scale(1/aspectX(),1);seal(ctx,0,0,'登阶',brass,20);
        ctx.restore();
      }

      // Inner Ink Perimeter Frame
      ctx.strokeStyle = isLocked ? '#991b1b' : (isBoss ? '#7f1d1d' : 'rgba(22, 19, 16, 0.85)');
      ctx.lineWidth = isLocked ? 5 : 3;
      if(!bambooView())ctx.strokeRect(r.x, r.y, r.w, r.h);

      // Erase doorway wall blocks ONLY for open corridors; draw closed iron gate on uncleared normal room exits!
      for (const c of dungeon.corridors) {
        if (c.aId !== r.id && c.bId !== r.id) continue;
        const unlockedByClear = isCorridorUnlockedByClear(c);
        if (!unlockedByClear) {
          // Closed Exit Gate on Uncleared Normal Room (门闭: only opens after clearing this room!)
          if (vis.litRoomIds.has(r.id)) {
            ctx.save();
            ctx.strokeStyle = '#57534e'; ctx.lineWidth = 6;
            ctx.beginPath();
            let mx, my;
            if (c.dir === 'h') { const gx = (c.x < r.cx) ? r.x : r.x + r.w; ctx.moveTo(gx, c.y + 4); ctx.lineTo(gx, c.y + c.h - 4); mx = gx; my = c.y + c.h * 0.5; }
            else { const gy = (c.y < r.cy) ? r.y : r.y + r.h; ctx.moveTo(c.x + 4, gy); ctx.lineTo(c.x + c.w - 4, gy); mx = c.x + c.w * 0.5; my = gy; }
            ctx.stroke();
          ctx.translate(mx,my);ctx.scale(1/aspectX(),1);seal(ctx,0,0,'闭','#b09b83');
            ctx.restore();
          }
          continue;
        }
        if (!vis.visCorrIds.has(c.id)) continue;
        if (!isLocked) {
          if(bambooView())continue;
          ctx.save();
          if(c.dir==='h'){ctx.translate(c.x<r.cx?r.x-4:r.x+r.w+4,c.y+c.h/2);ctx.rotate(Math.PI/2)}
          else ctx.translate(c.x+c.w/2,c.y<r.cy?r.y-4:r.y+r.h+4);
          const span=(c.dir==='h'?c.h:c.w)-3;
          ctx.fillStyle='#3a2a21';ctx.fillRect(-span/2,-10,span,20);
          ctx.fillStyle='#87664a';ctx.fillRect(-span/2,-8,span,15);
          ctx.fillStyle='#c2a071';ctx.fillRect(-span/2,-8,span,2);
          for(let i=-2;i<=2;i++){ctx.fillStyle='#48352d';ctx.fillRect(i*24-1,-2,3,3)}
          ctx.restore();
        } else {
          // Glowing Cinnabar Talisman Seal Gate (封)
          ctx.save();
          ctx.strokeStyle = '#b91c1c'; ctx.lineWidth = 7; ctx.shadowColor = 'rgba(185, 28, 28, 0.72)'; ctx.shadowBlur = 14;
          ctx.beginPath();
          let mx, my;
          if (c.dir === 'h') { const gx = (c.x < r.cx) ? r.x : r.x + r.w; ctx.moveTo(gx, c.y); ctx.lineTo(gx, c.y + c.h); mx = gx; my = c.y + c.h * 0.5; }
          else { const gy = (c.y < r.cy) ? r.y : r.y + r.h; ctx.moveTo(c.x, gy); ctx.lineTo(c.x + c.w, gy); mx = c.x + c.w * 0.5; my = gy; }
          ctx.stroke();
          ctx.shadowBlur=0;ctx.translate(mx,my);ctx.scale(1/aspectX(),1);seal(ctx,0,0,'封','#c1462e');
          ctx.restore();
        }
      }
    }
    ctx.restore();
  }
  const spriteRows={warrior:0,assassin:1,soldier:2,archer:3,shield:4,miniboss:5,boss:6,demon:7};
  const lastPose=new WeakMap();
  // The blade is registered to the guard and point in each painted pose.
  // Both coordinates are in the local 224 x 144 cell, before mirroring.
  const bladeSockets=[
    [[96,106,34,125],[96,105,37,119],[96,109,37,126],[99,104,41,119],[99,105,42,119],[99,105,40,126],
     [94,118,37,134],[96,104,37,117],[94,75,33,63],[108,46,48,35],[107,86,51,97],[139,51,181,21],
     [160,96,221,96],[108,103,161,143],[127,119,180,140],[125,108,176,90],[137,102,189,88],[133,86,152,43],
     [102,113,48,130],[124,83,124,37],[102,101,57,105],[97,93,55,123]],
    [[89,100,46,118],[93,90,50,96],[94,88,52,93],[101,94,61,97],[101,89,58,93],[97,100,56,114],
     [92,104,58,130],[71,87,33,91],[92,103,49,118],[132,48,108,32],null,[134,49,166,23],
     [159,85,209,86],[147,124,181,143],[145,124,181,143],[149,89,183,92],null,[92,108,61,131],
     [90,110,57,136],[130,83,146,49],[94,88,52,97],[97,110,60,119]]
  ];
  const footCycles=[[0,2,3,5,4,1],[0,1,2,3,4,5],[0,1,5,3,4,2]];
  const footLifts=[0,3,1,0,3,1];
  const bodyActions={
    basic: [6,6,7,7,8,8,8,9,9,9,11,12,12,13,14,14,14,14,15,16,16,17,17,18],
    spin:  [7,8,8,9,9,11,12,13,14,15,16,17,9,11,12,13,14,14,15,16,17,17,18,18],
    combo1:[18,6,6,7,7,8,8,9,9,11,11,12,12,12,13,14,14,13,15,15,16,16,17,18],
    combo2:[6,6,8,8,7,7,7,14,14,13,13,12,12,15,15,11,11,9,9,8,8,6,17,18],
    combo3:[6,7,8,9,11,12,13,14,14,13,12,15,11,9,9,11,12,13,14,15,16,17,18,18],
    iaido: [6,6,20,20,20,20,7,7,12,12,12,13,14,14,15,15,15,16,16,17,17,17,18,18]
  };
  function heroCell(unit,row,pose,forced){
    if(unit.artPose&&unit.artPose.left>0)return moveCell(unit.artPose);
    if(forced===1||unit.dashTimer>0)return 20;
    if(unit.hurtEnd>elapsedTime||unit.hitFlash>0)return 21;
    if(unit.kit?.peak!=null)return unit.kit.peak>.4?9:8;
    if(unit.isSheathed)return 6;
    if(unit.isWarriorCharging)return unit.warriorChargeTime>.35?9:8;
    const swing=unit.activeCut;
    if(unit===player&&performance.now()<visualHold&&swing?.life>0)return (bodyActions[swing.action]||bodyActions.basic)[12];
    if(swing?.life>0){
      const timeline=bodyActions[swing.action]||bodyActions.basic;
      return timeline[bladeFrame(1-swing.life/swing.maxLife)];
    }
    if(unit.isBlocking)return 19;
    return pose.walk>elapsedTime?footCycles[row][Math.floor(pose.step)%6]:18;
  }
  function paintedBlade(unit,row,frame){
    const id=unit.weaponId||unit.equippedWeaponId||DEFAULT_WEAPON_ID[unit.classId];
    const socket=bladeSockets[row][frame],index=itemCell(id,'blade'),img=ASSET_IMGS.blades;
    if(!socket||!isAssetReady(img)||index<0||index>=28)return;
    const [x,y,tx,ty]=socket,len=Math.hypot(ty-y,tx-x);
    ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(ty-y,tx-x));
    if(unit.isSheathed){
      ctx.fillStyle='#251c22';ctx.fillRect(-1,-3,len+2,6);
      ctx.fillStyle='#ba8950';ctx.fillRect(0,-4,3,8);ctx.fillRect(len-2,-3,3,6);
    }else{
      const h=row===0?24:17;
      ctx.drawImage(img,(index%4)*256+65,Math.floor(index/4)*96,190,96,-2,-h/2,len+4,h);
    }
    if(unit===player&&(unit.isSheathed||unit.isWarriorCharging))chargeBlade(unit,len);
    ctx.restore();
  }
  const fallenCells={shield:18,miniboss:19,demon:20,soldier:21,archer:22,boss:23};
  function enemyCell(unit,kind,pose,fallen,hurt){
    if((kind==='boss'||kind==='demon')&&isAssetReady(ASSET_IMGS.lords))
      return lordCell({...unit,type:kind},fallen,hurt,pose.walk>elapsedTime,Math.floor(pose.step));
    if(fallen)return ['unit4',fallenCells[kind]];
    const tg=unit.telegraph,charge=tg?1-tg.timer/Math.max(.01,tg.maxTimer):0;
    const strike=unit.strikeEnd>elapsedTime||unit.dashTimer>0;
    const gait=Math.floor(pose.step),moving=pose.walk>elapsedTime;
    if(kind==='soldier')return ['unit3',hurt?10:strike?8:tg?7:moving?gait%6:6];
    if(kind==='archer')return ['unit3',hurt?17:strike?16:tg?15:moving?12+gait%2:14];
    if(kind==='boss')return ['unit3',hurt?23:strike?22:tg?21:moving?18+gait%2:20];
    const offset=kind==='shield'?0:kind==='miniboss'?6:12;
    return ['unit4',offset+(hurt?5:strike?4:tg?charge>.16?3:0:moving?1+gait%2:0)];
  }
  function advanceFootwork(pose,x,y,hero,chief=false){
    const distance=Math.hypot(pose.x-x,pose.y-y);
    if(distance>.04){
      pose.step+=Math.min(distance,36)/(hero?10:chief?7:14);
if(chief){const dt=elapsedTime-(pose.tick??elapsedTime);if(dt>0)pose.speed=.76*(pose.speed||0)+.24*distance/dt;pose.tick=elapsedTime}
      pose.walk=elapsedTime+.085;
    }
    pose.x=x;pose.y=y;
  }
  function fighter(unit,kind,r,forced) {
    if(kind==='lancer')return drawLancer(unit,r,forced);
    if(!(kind in spriteRows))return false;
    const row=spriteRows[kind],hero=row<2,{x,y}=unit;
    const pose=lastPose.get(unit)||{x,y,walk:-1,step:0,dir:1};
    advanceFootwork(pose,x,y,hero,major(unit)||kind==="miniboss");
    const swing=unit.activeCut;
    const facing=hero&&unit.artPose?.left>0?unit.artPose.a:hero?(swing?.life>0?swing.angle:unit.aimAngle):unit.telegraph?.angle??unit.facingAngle;
    const side=Math.cos(facing??0);
    if(hero&&unit.faceDir&&state!=='execute'&&state!=='stealth_kill')pose.dir=unit.faceDir;
    else if(Math.abs(side)>.12)pose.dir=Math.sign(side);
    lastPose.set(unit,pose);
    const hurt=unit.hitFlash>0||unit.hurtEnd>elapsedTime,fallen=forced===4||unit.downed||unit.hp<=0;
    let [key,frame]=hero?[row?'unit1':'unit2',heroCell(unit,row,pose,forced)]:enemyCell(unit,kind,pose,fallen,hurt);
if(!hero&&(major(unit)||kind==="miniboss")&&!fallen&&!hurt&&!unit.telegraph&&!(unit.strikeEnd>elapsedTime)&&pose.walk>elapsedTime&&isAssetReady(ASSET_IMGS.footwork)){
 const row=kind==='miniboss'?15:lord(kind).row;
 key='footwork';frame=16*row+(pose.speed>88?8:0)+Math.floor(pose.step)%8;
}
    if(hero&&unit.isStealth&&!forced&&!fallen&&!hurt&&!unit.isSheathed&&!unit.isBlocking&&!unit.isWarriorCharging&&
        !unit.artPose&&!(unit.activeCut?.life>0)&&isAssetReady(ASSET_IMGS.prowl)){
      key='prowl';frame=row*6+(pose.walk>elapsedTime?Math.floor(pose.step*1.5)%6:0);
    }
    const img=ASSET_IMGS[key],useSheet=isAssetReady(img)&&!(hero&&fallen);
    if(!useSheet&&!isAssetReady(ASSET_IMGS.actors))return false;
    const idle=hero?frame===18:!unit.telegraph&&pose.walk<=elapsedTime;
    const bob=idle?Math.round(Math.sin(elapsedTime*3.2+row)*1.25):0;
    ctx.save();ctx.imageSmoothingEnabled=false;
    ctx.translate(Math.round(x),Math.round(y+r*.89));
    if(bambooView()){
      ctx.fillStyle='#1e2a205e';ctx.beginPath();ctx.ellipse(-r*.65,0,r*1.92,r*.52,-.09,0,Math.PI*2);ctx.fill();
      standUpright(x,y+r*.89);
      const size=hero?1.10:1.20;ctx.scale(size,size);
    }
    ctx.fillStyle='rgba(23,19,17,.42)';ctx.beginPath();ctx.ellipse(0,-1,r*1.32,r*.34,0,0,Math.PI*2);ctx.fill();
    // Upright figures keep the original atlas proportions.
    ctx.scale(pose.dir*(useSheet&&!hero?-1:1)/aspectX(),1);
    if(hero&&unit.artPose?.left>0)poseShift(unit.artPose);
    if(unit.freezeTimer>0)ctx.filter='hue-rotate(155deg) brightness(1.27)';
    else if(hurt)ctx.filter='brightness(1.48)';
    if(useSheet){
      const scale=hero?r*(row ? .0505:.055):r*(kind==='boss' ? .026:kind==='demon' ? .027:kind==='miniboss' ? .041:.046);
      const lift=hero&&key!=='prowl'&&frame<6?footLifts[Math.floor(pose.step)%6]:0;
      ctx.translate(0,-lift);ctx.scale(scale,scale+bob/144);ctx.translate(-112,-144);
      const cols=key==='lords'?12:key==='footwork'?8:6;
      ctx.drawImage(img,frame%cols*224,Math.floor(frame/cols)*144,224,144,0,0,224,144);
      if(key==='prowl'){
        const i=frame%6;ctx.translate(0,[6,8,7,5,7,8][i]);
        paintedBlade(unit,row,i||6);
      }else if(hero)paintedBlade(unit,row,frame);
    }else{
      const h=Math.round(r*4.25);
      inkTile('actors',row*5+(fallen?4:hurt?3:idle?0:1),-h*.8,-h,h*1.6,h);
    }
    ctx.restore();return true;
  }
  function fallSprite(e) {
    if(e) vfx.push({type:'fallen',x:e.x,y:e.y,r:e.r,kind:e.type,facingAngle:e.facingAngle,life:.55,maxLife:.55});
  }

  function drawRoomFogOverlay() {
    if (!dungeon) return;
    const vis = getDungeonVisibilitySets();
    for (const r of dungeon.rooms) {
      // ONLY unvisited adjacent rooms have clean swirling black mist (no text!); visited rooms stay permanently lit!
      if (!vis.adjRoomIds.has(r.id)) continue;
      const a = Math.max(0.45, Math.min(0.95, r.fogAlpha));
      ctx.save();
      ctx.fillStyle = `rgba(7, 6, 6, ${(a * 0.94).toFixed(3)})`;
      ctx.fillRect(r.x - 16, r.y - 16, r.w + 32, r.h + 32);

      // Swirling dark-ink black mist clouds across adjacent room
      const ox = Math.sin(elapsedTime * 0.75 + r.id) * 32;
      const g = ctx.createRadialGradient(r.cx + ox, r.cy, 24, r.cx + ox, r.cy, Math.max(r.w, r.h) * 0.58);
      g.addColorStop(0, `rgba(28, 25, 22, ${(a * 0.34).toFixed(3)})`);
      g.addColorStop(0.6, `rgba(12, 10, 10, ${(a * 0.58).toFixed(3)})`);
      g.addColorStop(1, 'rgba(7, 6, 6, 0.92)');
      ctx.fillStyle = g;
      ctx.fillRect(r.x - 14, r.y - 14, r.w + 28, r.h + 28);
      ctx.restore();
    }
  }

  // Raycast telegraph distance so enemy aim lines, fan trajectories & dash lanes stop cleanly at walls & solid obstacles!
  function castTelegraphRayDist(x, y, angle, maxDist, pad, room) {
    if (!room) return maxDist;
    const step = 6;
    const dx = Math.cos(angle), dy = Math.sin(angle);
    for (let d = step; d <= maxDist; d += step) {
      const px = x + dx * d, py = y + dy * d;
      if (px < room.x + pad || px > room.x + room.w - pad || py < room.y + pad || py > room.y + room.h - pad) {
        return Math.max(0, d - step);
      }
      if (pointHitsObstacle(px, py, pad, room)) {
        return Math.max(0, d - step);
      }
    }
    return maxDist;
  }

  // Ordinary strokes reuse the windup bearing and hit shape, including follow-ups.
  function warnOrdinary(e,tg,room,prog){
    if(!room||!lordStrokes[tg.move])return;
    const bow=tg.move==='bow',a=tg.angle;
    const range=bow?castTelegraphRayDist(e.x,e.y,a,lordStrokes.bow[0],3,room):0;
    const z=bow?lane(e,at(e,a,range),7+player.r):strikeZone({...tg,x:e.x,y:e.y});
    ctx.save();ctx.beginPath();ctx.rect(room.x,room.y,room.w,room.h);ctx.clip();
    if(!bow&&room.obstacles.some(o=>!o.passable&&distance(e,o)<z.r+(o.r||40))){
      ctx.beginPath();ctx.moveTo(z.x,z.y);
      const count=Math.ceil(z.half*40);
      for(let j=0;j<=count;j++){
        const dir=a+z.half*(2*j/count-1);
        const pt=at(z,dir,castTelegraphRayDist(z.x,z.y,dir,z.r,4,room));
        ctx.lineTo(pt.x,pt.y);
      }
      ctx.closePath();ctx.clip();
    }
    edgeZone(z,'#ed3824',.95,.21+prog*.2);
    traceZone(z);ctx.clip();
    const inner=bow?lane(e,at(e,a,range*prog),z.r):{...z,r:z.r*prog};
    edgeZone(inner,prog>.8?'#fff0a8':'#ffaf55',.9,.15);
    ctx.restore();
  }
  function drawEnemyTelegraph(e) {
    const tg = e.telegraph;
    if(!tg)return;
    const rm = dungeon ? dungeon.rooms[e.roomId] : null;
    const prog = Math.max(0, Math.min(1, 1 - tg.timer / tg.maxTimer));
    const pulse = 0.55 + 0.45 * Math.sin(elapsedTime * 28);
    if(tg.kind==='ordinary')return warnOrdinary(e,tg,rm,prog);
    ctx.save();
    if(tg.kind==='court'){courtPaint(tg.zones,rm,e.color,prog)}else if (tg.kind === 'aimLine') {
      // Archer crimson-gold dotted aim sightline clipped to forward wall / obstacle
      const effLen = castTelegraphRayDist(e.x, e.y, tg.angle, tg.range, 4, rm);
      const ex = e.x + Math.cos(tg.angle) * effLen, ey = e.y + Math.sin(tg.angle) * effLen;
      const {line,dot}=inkBrush(ctx,2);
      ctx.globalAlpha=.55+.45*prog;
      for(let i=0;i<effLen;i+=14){
        const j=Math.min(effLen,i+8),u=Math.cos(tg.angle),w=Math.sin(tg.angle);
        line(e.x+u*i,e.y+w*i,e.x+u*j,e.y+w*j,'#b63526',2);
      }
      dot(ex-2,ey-2,ivory,3);
      inkPulse(e.x,e.y,e.r+12*(1-prog)+4,brass);
    } else if (tg.kind === 'meleeArc' || tg.kind === 'shieldBash') {
      // Soldier / Shield filling melee sector telegraph clipped inside room walls
      if (rm) { ctx.beginPath(); ctx.rect(rm.x, rm.y, rm.w, rm.h); ctx.clip(); }
      const col = tg.kind === 'shieldBash' ? '34, 112, 108' : '185, 28, 28';
      ctx.fillStyle = `rgba(${col}, 0.14)`;
      ctx.beginPath(); ctx.moveTo(e.x, e.y); ctx.arc(e.x, e.y, tg.range, tg.angle - tg.arc, tg.angle + tg.arc); ctx.closePath(); ctx.fill();
      ctx.fillStyle = `rgba(${col}, ${(0.28 + 0.30 * prog).toFixed(2)})`;
      ctx.beginPath(); ctx.moveTo(e.x, e.y); ctx.arc(e.x, e.y, tg.range * prog, tg.angle - tg.arc, tg.angle + tg.arc); ctx.closePath(); ctx.fill();
      const {line,ring}=inkBrush(ctx,2);
      const c=tg.kind==='shieldBash'?'#205f5c':'#ac3022';
      ring(e.x,e.y,tg.range,c,1,1,tg.angle-tg.arc,tg.arc*2);
      ring(e.x,e.y,tg.range*prog,brass,1,1,tg.angle-tg.arc,tg.arc*2);
      for(const a of [tg.angle-tg.arc,tg.angle+tg.arc])
        line(e.x,e.y,e.x+tg.range*Math.cos(a),e.y+tg.range*Math.sin(a),c);
    } else if (tg.kind === 'bossDash') {
      // Boss dash danger corridor truncated cleanly at forward wall / pillar!
      const hw = (tg.width || e.r * 2) * 0.5;
      const len = Math.max(e.r + 10, castTelegraphRayDist(e.x, e.y, tg.angle, tg.range, e.r, rm));
      if (rm) { ctx.beginPath(); ctx.rect(rm.x, rm.y, rm.w, rm.h); ctx.clip(); }
      ctx.translate(e.x, e.y); ctx.rotate(tg.angle);
      ctx.fillStyle = 'rgba(185, 28, 28, 0.16)';
      ctx.fillRect(0, -hw, len, hw * 2);
      ctx.fillStyle = `rgba(220, 38, 38, ${(0.24 + 0.28 * prog).toFixed(2)})`;
      ctx.fillRect(0, -hw, len * prog, hw * 2);
      const {line}=inkBrush(ctx,2);
      for(const sign of [-1,1])line(0,sign*hw,len,sign*hw,'#ac3022',2);
      line(len,-hw,len,hw,'#ac3022',2);
      const span = Math.max(24, len - 24);
      for (let k = 0; k < 4; k++) {
        const cx = ((k * 52 + elapsedTime * 190) % span) + 14;
        if (cx + 8 > len) continue;
        for(const side of [-1,1])line(cx-10,side*hw*.52,cx+8,0,ivory,2);
      }
    } else if (tg.kind === 'bossFan') {
      // Boss fan projectile trajectory warning lines individually clipped to forward walls / pillars!
      const count = tg.count || 3;
      for (let k = 0; k < count; k++) {
        const a = tg.angle + (k - (count - 1) / 2) * 0.22;
        const effLen = castTelegraphRayDist(e.x, e.y, a, tg.range, 5, rm);
        const ex = e.x + Math.cos(a) * effLen, ey = e.y + Math.sin(a) * effLen;
        const {line,dot}=inkBrush(ctx,2);
        ctx.globalAlpha=.5+.5*prog;
        line(e.x,e.y,ex,ey,'#a42e22',2);
        line(e.x,e.y,e.x+(ex-e.x)*prog,e.y+(ey-e.y)*prog,brass);
        dot(ex-2,ey-2,ivory,2);
      }
    } else if (tg.kind === 'bossSlam') {
      // Boss radial AoE slam expanding warning circle clipped inside room walls
      if (rm) { ctx.beginPath(); ctx.rect(rm.x, rm.y, rm.w, rm.h); ctx.clip(); }
      ctx.fillStyle = 'rgba(185, 28, 28, 0.14)';
      ctx.beginPath(); ctx.arc(e.x, e.y, tg.range, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = `rgba(220, 38, 38, ${(0.26 + 0.28 * prog).toFixed(2)})`;
      ctx.beginPath(); ctx.arc(e.x, e.y, tg.range * prog, 0, Math.PI * 2); ctx.fill();
      inkPulse(e.x,e.y,tg.range,'#bc3928');
      inkBrush(ctx).ring(e.x,e.y,tg.range*prog,ivory);
    }
    ctx.restore();

    // Overhead bold pulsing attack callout!
    if(tg.kind==='court')return;
    ctx.save();
    const isBossTier = e.type === 'miniboss' || e.type === 'boss' || e.type === 'demon';
    const fs = isBossTier ? 19 : 15;
    const wy = e.y - e.r*3.6 - (isBossTier ? 34 : 26) - Math.sin(prog * Math.PI) * 5;
    ctx.translate(e.x,wy);ctx.scale(1/aspectX(),1);
    seal(ctx,0,0,tg.label||'！',pulse>.7?brass:'#d45335',fs);
    ctx.restore();
  }

  function drawEnemiesAndStealth() {
    if(atHome())return showTargets();
    const vis = getDungeonVisibilitySets();
    // Draw ground attack telegraphs underneath entities first so characters stay sharp!
    for (const e of enemies) {
      if (!vis.litRoomIds.has(e.roomId) && !vis.adjRoomIds.has(e.roomId)) continue;
      if (e.telegraph) drawEnemyTelegraph(e);
    }

    for (const e of enemies) {
      if (!vis.litRoomIds.has(e.roomId) && !vis.adjRoomIds.has(e.roomId)) continue;
      const rm = dungeon ? dungeon.rooms[e.roomId] : null;
      if (rm && rm.fogAlpha > 0.78) continue;
      const visAlpha = rm && rm.fogAlpha > 0.15 ? Math.max(0.24, 1 - rm.fogAlpha * 1.15) : 1;

      ctx.save();
      ctx.globalAlpha = visAlpha;

      // 1. Stealth Vision Cone (synchronized with slightly increased getEnemyVisionRange)
      if (!e.alerted && visAlpha > 0.6) {
        const visionRange = getEnemyVisionRange(e);
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(e.x, e.y);
        ctx.arc(e.x, e.y, visionRange, e.facingAngle - 0.56, e.facingAngle + 0.56);
        ctx.closePath();
        const grad = ctx.createRadialGradient(e.x, e.y, 10, e.x, e.y, visionRange);
        grad.addColorStop(0, 'rgba(185, 28, 28, 0.30)');
        grad.addColorStop(0.7, 'rgba(185, 28, 28, 0.12)');
        grad.addColorStop(1, 'rgba(185, 28, 28, 0.03)');
        ctx.fillStyle = grad; ctx.fill();
        ctx.strokeStyle = 'rgba(153, 27, 27, 0.48)'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.restore();
      }
        ctx.restore();
        atDepth(e.y+e.r*.89,()=>{
        ctx.save();ctx.globalAlpha=visAlpha;
      // 2. Shield Soldier Frontal Shield Arc
      if (e.type === 'shield' && e.shieldHp > 0) {
        const {ring}=inkBrush(ctx);
        ring(e.x,e.y,e.r+7,lacquer,1,3,e.facingAngle-1.12,2.24);
        ring(e.x,e.y,e.r+7,jade,1,2,e.facingAngle-1.12,2.24);
      }

      // 3. Ink Seal Glyph Entity
      const col = e.hitFlash > 0 ? '#ffffff' : (e.freezeTimer > 0 ? '#38bdf8' : e.color);
      if (!fighter(e,e.type,e.r)) drawCharEntity(e.x, e.y, e.r, null, col, e.hitFlash > 0 ? '#fff' : e.color, (e.type === 'boss' || e.type === 'demon' || e.type === 'miniboss') ? 14 : 6);

        // Stealth execution marker
      if (stealthTarget === e) {
        inkPulse(e.x,e.y,e.r+12,'#cc4d34');
        ctx.save();ctx.translate(e.x,e.y-e.r*3.55-26);ctx.scale(1/aspectX(),1);
        seal(ctx,0,0,'处决','#d94b33',16);ctx.restore();
      }

      // 4. HP Bar & Independent Shield Bar
      const bw = Math.max(32, e.r * 2.1), bx = e.x - bw / 2;
      let by = e.y - e.r * (bambooView()?4.3:3.55) - 8;
      if(e.hp>0&&e.type!=='boss'&&e.type!=='demon'){
        ctx.fillStyle='#231717';ctx.fillRect(bx-1,by-1,bw+2,6);
        ctx.fillStyle='#ae3929';ctx.fillRect(bx,by,bw*e.hp/e.maxHp,4);
        ctx.fillStyle='#ec9462';ctx.fillRect(bx,by,bw*e.hp/e.maxHp,1);
        ctx.fillStyle=brass;ctx.fillRect(bx-2,by,2,4);ctx.fillRect(bx+bw,by,2,4);
      }
      if (e.type === 'shield' && e.maxShieldHp > 0) {
        by -= 6.5;
        ctx.fillStyle = 'rgba(22, 19, 16, 0.82)'; ctx.fillRect(bx, by, bw, 4.5);
        ctx.fillStyle = jade; ctx.fillRect(bx, by, bw * Math.max(0, e.shieldHp / e.maxShieldHp), 4.5);
      }

      // 5. Alert "！发现" or Hearing "？异响" Animation
      if (!e.telegraph && e.alertAnimTimer > 0) {
          ctx.save();ctx.translate(e.x,e.y-e.r*3.55-28);ctx.scale(1/aspectX(),1);
          seal(ctx,0,0,'发现','#d34c34',15);ctx.restore();
        }else if(!e.telegraph&&e.heardTimer>0&&!e.alerted){
          ctx.save();ctx.translate(e.x,e.y-e.r*3.55-28);ctx.scale(1/aspectX(),1);
          seal(ctx,0,0,'异响',brass);ctx.restore();
        }

      // 6. Idle Chat Bubble
      if (!e.telegraph && !e.heardTimer && e.chatTimer > 0 && e.chatText && visAlpha > 0.65) {
        ctx.save();ctx.translate(e.x,e.y-e.r*3.55-27);ctx.scale(1/aspectX(),1);
        seal(ctx,0,0,e.chatText,'#ab9471',13);ctx.restore();
      }
      ctx.restore();
        });
    }
  }

  const brass='#edbd72', ivory='#fff3bf', lacquer='#281b18', jade='#91ceb4';
  function chargeBlade(unit,length){
    const sheath=unit.isSheathed;
    const pct=Math.min(1,sheath?(unit.sheathTime||0)/2:unit.warriorChargeTime);
    const color=sheath?'#d4adff':'#ffbd54', shade=sheath?'#673967':'#b74824';
    const {line,dot}=inkBrush(ctx,2),tick=Math.floor(elapsedTime*24);
    const end=length*pct;
    line(0,-4,end,-4,shade,2);line(0,-5,end,-5,color);
    for(let i=0;i<Math.ceil(9*effectDensity());i++){
      const q=(tick+i*7)%19/19,a=i*2.4;
      const x=end*.68+Math.cos(a)*q*38,y=Math.sin(a)*q*29;
      line(x,y,x*(1-q*.13)+end*.088*q,y*.75,color);
      dot(x,y,ivory);
    }
    const glare=pct>=1?9+Math.round(4*Math.sin(tick*.52)):3;
    line(end-glare,-4,end+glare,-4,ivory);
    line(end,-4-glare,end,glare-4,ivory);
    if(pct>=1)dot(end-2,-6,'#fffcdf',3);
  }
  // Sample the breeze in world space, so already emitted leaves never turn with the hero.
  function footwind(v,t){
    const {line,dot}=inkBrush(ctx,1.5),s=v.side;
    const u=Math.cos(v.angle),w=Math.sin(v.angle);
    const point=(x,y)=>[v.x+u*x-w*s*y,v.y+w*x+u*s*y];
    ctx.globalAlpha=.94*(1-t*t);
    const d=9+12*t,head=3-9*t;
    const tip=point(head,d),mid=point(head-8,d+2),end=point(head-22+t*11,d-1);
    line(...end,...mid,'#406559');line(...mid,...tip,'#eff8d6',2);
    line(...end,...tip,'#96c4a9');
    if(settings.vfxQuality!=='low'){
      const [x,y]=point(-10*t,6+12*t);
      line(x-4,y+1,x+2,y-3,'#3d6855',2);
      line(x-3,y+1,x+4,y-4,'#adc790');
      dot(x+4,y-4,'#f4e6a7');
      if(settings.vfxQuality==='high')line(...point(-2,4+t*6),...point(-10,5+t*5),ivory);
    }
  }
  function seal(g,x,y,text,accent=brass,size=14){
    g.save();g.translate(Math.round(x),Math.round(y));
    g.font=size+'px '+FONT_JH;
    const w=Math.ceil(g.measureText(text).width/2)+5,h=Math.ceil(size/2)+3;
    g.fillStyle=accent;g.fillRect(-w-1,1-h,2*w+2,2*h-2);g.fillRect(-w,-h,2*w,2*h);
    g.fillStyle=lacquer;g.fillRect(-w,2-h,2*w,2*h-4);g.fillRect(1-w,1-h,2*w-2,2*h-2);
    g.fillStyle=ivory;g.textAlign='center';g.textBaseline='middle';g.fillText(text,0,1);g.restore();
  }
  function inkPulse(x,y,r,c,alpha=1){
    const {ring,dot}=inkBrush(ctx,r>70?2.5:1.8);
    ctx.save();ctx.globalAlpha*=alpha;
    for(let i=0;i<4;i++){
      const a=i*Math.PI/2;
      ring(x,y,r,lacquer,1,2,a+.09,1.39);
      ring(x,y,r,c,1,1,a+.09,1.39);
      dot(x+r*Math.cos(a)-1,y+r*Math.sin(a)-1,ivory,2);
      if(settings.vfxQuality==='high')ring(x,y,r*.9,brass,1,1,a+.16,.44);
    }
    ctx.restore();
  }
  function drawHeldEffect(){
    const {x,y,r,isBlocking:guard,isSheathed:sheath,isWarriorCharging:charge}=player;
    const parry=guard&&player.blockTime<=getWarriorParryWin();
    const aiming=player.kit.gather!=null||guard||charge||sheath||assassinAtkDrag.active||warriorAtkDrag.active||warriorDefDrag.active;
    const a=(player.classId==='lancer'&&aimDrag?.a!=null)?aimDrag.a:aiming?player.aimAngle:(player.kit.travel?.a??moveInputAngle??player.aimAngle);
    const {line,ring}=inkBrush(ctx,1.6);
    if(guard){
      const c=parry?ivory:jade;
      ring(x,y,r+17,lacquer,1,3,a-1.12,2.24);
      ring(x,y,r+17,c,1,2,a-1.12,2.24);
      for(let k=-2;k<=2;k++){
        const b=a+k*.47;
        line(x+(r+14)*Math.cos(b),y+(r+14)*Math.sin(b),x+(r+21)*Math.cos(b),y+(r+21)*Math.sin(b),brass,2);
      }
    }
    if(player.classId==='lancer'||aiming||moveInputAngle!=null||!mouse.active){
      const u=Math.cos(a),v=Math.sin(a),d=r+(guard?31:20);
      for(const s of [-1,1]){
        const tx=x+u*d,ty=y+v*d,bx=tx-6*u+s*5*v,by=ty-6*v-s*5*u;
        line(bx-1,by-1,tx-1,ty-1,lacquer,3);line(bx,by,tx,ty,aiming?ivory:brass,2);
      }
    }
  }
  function stanceMeter(hidden){
    const p=player,guard=p.isBlocking,sheath=p.isSheathed;
    ctx.save();ctx.translate(Math.round(p.x),Math.round(p.y));ctx.scale(1/aspectX(),1);
    ctx.translate(0,12);
    if(p.classId==='lancer')spearMeter(p.kit);
if(p.classId==='assassin'){
 const k=p.kit;ctx.fillStyle='#251d21';ctx.fillRect(-28,24,56,6);ctx.fillStyle=k.shroud?'#a28fd8':'#f6816c';ctx.fillRect(-26,25,52*k.breath/100,4);
}
    if(p.classId==='warrior'){
      const k=p.kit,pct=k.peak!=null?(k.crush?1:k.peak/1.5):k.will/150;
      if(pct>0){ctx.fillStyle='#2b1c18';ctx.fillRect(-29,24,58,6);ctx.fillStyle=pct>=1?'#fff2b0':k.peak!=null?'#ff8847':'#deb362';
      ctx.fillRect(-27,25,Math.round(54*pct),4)}
      if(pct>=1)seal(ctx,38,27,k.peak!=null?'劈':'势',brass,12);
    }
    ctx.translate(0,-12);
    if(hidden)seal(ctx,32,-29,'隐',jade,13);
    if(guard||sheath||p.isWarriorCharging){
      const max=guard?getWarriorDefMaxDur():sheath?Math.max(.01,flashNeed()):spinNeed();
      const time=guard?Math.max(0,max-p.blockTime):sheath?p.sheathTime:p.warriorChargeTime;
      const pct=Math.min(1,time/max);
      const ready=guard?p.blockTime<=getWarriorParryWin():pct>=1;
      const color=ready?ivory:guard?jade:sheath?'#d4adff':'#ffb351';
      const label=guard?(ready?'招架':'举盾'):sheath&&time>=3.5?'定身':ready?(sheath?'一闪':'旋斩'):'蓄势';
      const top=-Math.round(p.r*4.2)-(sheath?9:39);
      const by=(p.y-camera.y+top)*worldZoom()+viewH/2<90?54:top;
      // A slim sword with an enamel hilt fills from guard to point.
      ctx.translate(0,by);
      const {line,dot}=inkBrush(ctx,1);
      ctx.fillStyle=lacquer;ctx.fillRect(-48,-3,86,7);
      for(let i=0;i<4;i++)line(38,-3+i,42-i,0,lacquer,2);
      line(-44,-1,-32,-1,'#a26334',3);line(-31,-7,-31,5,lacquer,4);
      line(-30,-6,-30,5,brass,2);line(-28,-2,37,-2,'#b08d61');
      line(-28,2,37,2,'#966839');line(37,-2,41,0,brass);line(37,2,41,0,brass);
      const end=-28+Math.round(65*pct);
      if(pct>0){line(-28,-1,end,-1,color,3);line(-28,0,end,0,ivory)}
      if(ready){line(end,-4,end,4,ivory);dot(end-1,-1,ivory,3)}
      ctx.font='14px '+FONT_JH;ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.lineWidth=3;ctx.strokeStyle=lacquer;ctx.fillStyle=color;
      const text=label+' '+time.toFixed(1)+'s';
      ctx.strokeText(text,0,-14);ctx.fillText(text,0,-14);
    }
    ctx.restore();
  }

  function drawPlayerVFXAndBody() {
    if (!player) return;
    const clsColor = CLASSES[player.classId].color;
    const pDrawR=player.r;

    const blink = !player.artPose && !player.downed && !(player.hurtEnd>elapsedTime) && player.invuln > 0 && Math.floor(player.invuln * 18) % 2 === 0;

    {

      if(!player.downed)drawHeldEffect();

      // World-anchored afterimages and concealment
      for (const ai of afterimages) {
        const a = Math.max(0, ai.life / ai.maxLife);
        ctx.save();
        ctx.globalAlpha = a * 0.52;
        if (!fighter(ai,({将:'miniboss',王:'boss',魔:'demon'})[ai.char] || player.classId,ai.r,1)) drawCharEntity(ai.x, ai.y, ai.r * (0.9 + 0.1 * a), null, ai.color, ai.strokeColor, 8, 1.1);
        ctx.restore();
      }

      const curRm = dungeon ? dungeon.rooms[dungeon.currentRoomId] : null;
      const hiddenInBamboo = curRm && isPointInBambooCover(player.x, player.y, curRm);
      playerFootRing(player,player.isStealth||hiddenInBamboo);
      ctx.save();
      if(player.isStealth&&!hiddenInBamboo)ctx.globalAlpha=.87;
      if(blink)ctx.globalAlpha*=.69;
if(player.kit.shroud||player.kit.hold?.id===33)ctx.globalAlpha*=.39;
      if (!fighter(player,player.classId,pDrawR)) drawCharEntity(
        player.x, player.y, pDrawR, null,
      '#f5f2ea',clsColor,12,1.18

      );
      ctx.restore();
      if(!player.downed)stanceMeter(hiddenInBamboo||player.isStealth);

    }
  }

  function strikeInk(v,alpha,t){
    const {line,dot,ring}=inkBrush(ctx,settings.vfxQuality==='low'?3:1.8);
    const c=v.color||'#bf452e';
    ctx.globalAlpha=Math.min(1,alpha*1.6);
    ctx.translate(v.x,v.y);
    if(v.type==='dimLine'){
      const d=v.len*.55;
      ctx.rotate(v.angle);
      for(let j=-2;j<=2;j++){
        const reach=d*(1-.25*Math.abs(j));
        line(-reach,j*2,reach,j*2,j?c:ivory);
      }
      line(0,-17*alpha,0,17*alpha,ivory);
      for(let i=0;i<12*effectDensity();i++){
        const x=Math.sin(i*7)*d,y=(i%2?-1:1)*(4+19*t);
        line(x,y,x+7,y-2,brass);
      }
    }else if(v.type==='skyBolt'){
      let x=0;
      for(let i=1;i<=12;i++){
        const next=22*Math.sin(i*4+Math.floor(9*t));
        line(x-2,30-i*30,next-2,-i*30,'#519f99',3);
        line(x,30-i*30,next,-i*30,ivory);
        if(i%3===1)line(x,30-i*30,x+next*2,72-i*30,jade);
        x=next;
      }
      inkPulse(0,0,12+56*t,jade);
    }else{
      const spin=v.type==='whirlwind',slam=v.type==='innerPulse';
      const r=v.radius*(slam ? .38+.62*t:.91+.09*t);
      const width=spin?2.45:slam?(v.halfArc||Math.PI)*2:v.arc;
      const start=(v.angle||0)-width/2+(spin?t*5:0);
      for(let j=0;j<(spin?2:1);j++){
        const a=start+j*Math.PI;
        ring(0,0,r-3,lacquer,1,3,a,width);
        ring(0,0,r-2,c,1,2,a,width);
        ring(0,0,r,ivory,1,1,a+.08*width,width*.83);
        for(let k=0;k<Math.ceil(9*effectDensity());k++){
          const b=a+width*(k*.618%1),u=Math.cos(b),w=Math.sin(b),d=r*(1-.23*alpha);
          line(u*d,w*d,u*r,w*r,c,2);dot(u*r,w*r,brass,2);
        }
      }
    }
  }






  function drawShieldRiposte(v, progress) {
    const t = bladeFrame(progress) / 23;
    const surge = 1 - (1 - t) ** 4;
    const {line, dot} = inkBrush(ctx, settings.vfxQuality === 'low' ? 2.5 : 1.6);
    traceZone(sector(v, v.angle, v.radius, v.arc / 2));
    ctx.clip();
    ctx.translate(v.x, v.y);
    ctx.rotate(v.angle);
    ctx.globalAlpha = Math.min(1, (1 - t) * 2);
    // A bronze shield boss with swept wings, fixed to the point of impact.
    const tip = 29 + (v.radius - 29) * surge;
    const core = 23 + 31 * surge;
    for (const [size, color] of [[13, lacquer], [11, brass], [8, '#74321b'], [5, ivory]]) {
      for (let i = -size; i <= size; i += 1.5) {
        const h = (size - Math.abs(i)) * 1.18;
        line(core + i, -h, core + i, h, color);
      }
    }
    for (const side of [-1, 1]) {
      for (const [color, width] of [['#71351c', 4], [brass, 3], [ivory, 1]]) {
        line(core + 13, 0, core + 5, side * 16, color, width);
        line(core + 5, side * 16, core - 15, side * 26, color, width);
        line(core - 15, side * 26, core - 10, side * 17, color, width);
        line(core - 10, side * 17, core - 4, side * 17, color, width);
      }
      for (let i = 0; i < 5; i++) {
        const a = side * (.19 + i * .2);
        const r = tip - (i % 2) * 13, from = r - (1 - t) * (18 + i * 4);
        const x = Math.cos(a), y = Math.sin(a);
        line(x * from, y * from, x * r, y * r, '#b55b20', 2);
        line(x * from, y * from, x * r, y * r, i % 2 ? brass : ivory);
      }
    }
    line(core + 14, 0, tip, 0, brass, 3);
    line(core + 14, 0, tip, 0, ivory);
    for (let i = 0; i < 32 * effectDensity(); i++) {
      const a = Math.sin(37 * i) * v.arc / 2;
      const d = 22 + (v.radius - 22) * t * (.8 + .45 * Math.cos(i));
      dot(Math.cos(a) * d, Math.sin(a) * d, i % 3 ? brass : ivory, 1 + i % 2);
    }
  }

  function drawVFX() {
    for (const v of vfx) {
      if(v.type==='footwind')continue;
      const alpha = Math.max(0, Math.min(1, v.life / v.maxLife));
      const prog = 1 - alpha;
      ctx.save();
      if (v.type === 'shieldRiposte') {
        drawShieldRiposte(v, prog);
        ctx.restore();
        continue;
      }
      if(v.type==='ordinary'){
        drawOrdinary(v,prog);ctx.restore();continue;
      }
      if(v.type==='court'){
        ctx.globalAlpha=alpha;courtPaint(v.zones,dungeon.rooms[v.room],v.color,prog,true);ctx.restore();continue;
      }
      if(v.type==='veil'){
        const f=v.enter?prog:alpha;
        const {line}=inkBrush(ctx,2);
        ctx.globalAlpha=Math.sin(Math.PI*prog);
        for(let i=0;i<15*effectDensity();i++){
          const a=i*2.4+f*3.2,r=46-35*f;
          const x=v.x+Math.cos(a)*r,y=v.y+Math.sin(a)*r*.44-44*f;
          line(x,y,x-8,y+6,i%2?'#1e453d':'#79a482',2);line(x,y,x-5,y+3,'#edda9d');
        }
        ctx.restore();continue;
      }
      if (v.type === 'fallen') {ctx.globalAlpha=Math.min(1,alpha*1.7);fighter(v,v.kind,v.r,4);} else if (v.type === 'weaponArtVfx') {
        drawWeaponTrail(v,bladeFrame(prog),alpha);
      } else if (v.type === 'ring') {
        const r=Math.max(4,v.r+(v.maxR-v.r)*(1-alpha**1.45));
        inkPulse(v.x,v.y,r,v.color,alpha);
      } else if(['slash','whirlwind','innerPulse','dimLine','skyBolt'].includes(v.type)){
        strikeInk(v,alpha,prog);
      }














      ctx.restore();
    }
  }

  function renderMinimap() {
    if(atHome())return;
    if (!dungeon || !player) return;
    const mw = miniCanvas.width, mh = miniCanvas.height;
    miniCtx.clearRect(0, 0, mw, mh);
    const discovered = getDungeonVisibilitySets();
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const r of dungeon.rooms) { if(!r.visited&&!discovered.adjRoomIds.has(r.id))continue; minX = Math.min(minX, r.x); maxX = Math.max(maxX, r.x + r.w); minY = Math.min(minY, r.y); maxY = Math.max(maxY, r.y + r.h); }
    const pad = 22, scale = Math.min((mw - pad * 2) / Math.max(1, maxX - minX), (mh - pad * 2) / Math.max(1, maxY - minY));
    const ox = (mw - (maxX - minX) * scale) / 2 - minX * scale, oy = (mh - (maxY - minY) * scale) / 2 - minY * scale;


    miniCtx.strokeStyle = '#8c857a'; miniCtx.lineWidth = 4;
    for (const c of dungeon.corridors) {
      const a = dungeon.rooms[c.aId], b = dungeon.rooms[c.bId];
      if (!discovered.visCorrIds.has(c.id)) continue;
      miniCtx.strokeStyle = a.visited && b.visited ? '#c4ad83' : '#686157';
      miniCtx.beginPath(); miniCtx.moveTo(a.cx * scale + ox, a.cy * scale + oy); miniCtx.lineTo(b.cx * scale + ox, b.cy * scale + oy); miniCtx.stroke();
    }
    const icons = { spawn: '亭', normal: '兵', chest: '箱', spring: '泉', apothecary: '药', furnace: '炉', bell: '钟', boss: currentFloor >= 3 ? '魁' : '守' };
    for (const r of dungeon.rooms) {
      if (!r.visited && !discovered.adjRoomIds.has(r.id)) continue;
      const rx = Math.round(r.x * scale + ox), ry = Math.round(r.y * scale + oy), rw = Math.round(r.w * scale), rh = Math.round(r.h * scale), isCur = r.id === dungeon.currentRoomId;
      miniCtx.fillStyle = isCur ? '#ad3427' : !r.visited ? '#484540' : '#eee4ca';
      miniCtx.fillRect(rx, ry, rw, rh);
      miniCtx.strokeStyle = isCur ? '#ffdf95' : !r.visited ? '#928879' : '#bd9e70';
      miniCtx.lineWidth = (isCur || r.type === 'boss') ? 3 : 1.5; miniCtx.strokeRect(rx, ry, rw, rh);
      miniCtx.fillStyle = isCur ? '#fff5d8' : !r.visited ? '#d3caba' : r.type === 'boss' ? '#99281a' : '#211b15';
      const mFont = Math.max(11, Math.min(16, Math.round(Math.min(rw, rh) * 0.62)));
      miniCtx.font = `700 ${mFont}px ${FONT_JH}`; miniCtx.textAlign = 'center'; miniCtx.textBaseline = 'middle';
      miniCtx.fillText(icons[r.type] || '房', rx + rw / 2, ry + rh / 2 + 1);
    }
    if (isCoopLive()) {
      let cIdx = 0;
      for (const a of allies.values()) {
        if (!a) continue;
        miniCtx.fillStyle = a.downed ? '#a3352b' : '#4b4641';
        miniCtx.fillRect(Math.round(a.x * scale + ox) - 4, Math.round(a.y * scale + oy) - 4, 8, 8);
        cIdx++;
      }
    }
    miniCtx.fillStyle = '#fff3a9';
    miniCtx.fillRect(Math.round(player.x * scale + ox) - 4, Math.round(player.y * scale + oy) - 4, 8, 8);
  }

  function drawAllies() {
    if (!isCoopLive()) return;
    let cIdx = 0;
    for (const [pid, a] of allies.entries()) {
      if (!a) continue;
      const accent = ALLY_COLORS[cIdx % ALLY_COLORS.length];
      cIdx++;
      const cls = CLASSES[a.classId] || CLASSES.warrior;
    atDepth(a.y+14,()=>{
      ctx.save();
      if (a.downed) {
        const pulse = 24 + Math.sin(elapsedTime * 6) * 5;
      inkPulse(a.x,a.y,pulse,'#dc503e');
        if (!fighter(a,a.classId,15,4)) drawCharEntity(a.x, a.y, 15, null, '#fecaca', '#dc2626', 12, 1.15);
        if (player && player.revivingAlly && player.revivingAllyId === pid && player.reviveTimer > 0) {
          const prog = Math.min(1, player.reviveTimer / 5.0);
        inkBrush(ctx).ring(a.x,a.y,32,jade,1,2,-Math.PI/2,Math.PI*2*prog);
        }
        ctx.fillStyle = '#ef4444'; ctx.font = `700 13px ${FONT_JH}`; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
        ctx.strokeStyle = 'rgba(18,14,12,0.88)'; ctx.lineWidth = 3;
        const tip = (player && player.revivingAlly && player.revivingAllyId === pid) ? `救援 ${pid} ${(5 - player.reviveTimer).toFixed(1)}s` : `${pid} 倒地 · 靠近救援`;
        ctx.strokeText(tip, a.x, a.y - 26); ctx.fillText(tip, a.x, a.y - 26);
      } else {
        ctx.globalAlpha = a.shroud||a.isStealth ? 0.58 : 1;
        if (!fighter(a,a.classId,15)) drawCharEntity(a.x, a.y, 15, null, '#f8fafc', accent, 10, 1.18);
        ctx.globalAlpha = 1;
        const bw = 40, bh = 4.5, bx = a.x - bw * 0.5, by = a.y - 67;
        ctx.fillStyle = 'rgba(22,19,16,0.75)'; ctx.fillRect(bx, by, bw, bh);
        ctx.fillStyle = accent; ctx.fillRect(bx, by, bw * Math.max(0, Math.min(1, (a.hp || 1) / Math.max(1, a.maxHp || 1))), bh);
        ctx.font = `700 11.5px ${FONT_JH}`; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
        ctx.strokeStyle = 'rgba(18,14,12,0.85)'; ctx.lineWidth = 2.6;
        const nameLbl = `${pid} Lv.${a.level || 1}`;
        ctx.strokeText(nameLbl, a.x, by - 2); ctx.fillStyle = accent; ctx.fillText(nameLbl, a.x, by - 2);
      }
      ctx.restore();
    });
    }
  }

  function render() {
    hudCtx.clearRect(0,0,viewW,viewH);
    if(player&&dungeon)syncProjection();
    ctx.fillStyle='#1e2424';
    ctx.fillRect(0,0,viewW,viewH);
    if (!dungeon || !player) return;
    landscape();

    const sx = (Math.random() - 0.5) * camera.shake, sy = (Math.random() - 0.5) * camera.shake;
    let camZoom = 1;
    if (state === 'stealth_kill' && stealthKillState) {
      camZoom = 1 + Math.sin((stealthKillState.timer / stealthKillState.duration) * Math.PI) * 0.28;

    }
    ctx.save();
    ctx.translate(viewW / 2 + sx, viewH / 2 + sy);
    ctx.scale(camZoom*worldZoom()*aspectX(), camZoom*worldZoom());
    ctx.translate(-camera.x, -camera.y);

    drawDungeonWorld();
    for(const v of vfx)if(v.type==='footwind'){ctx.save();footwind(v,1-v.life/v.maxLife);ctx.restore()}
    const vis = getDungeonVisibilitySets();
    for (const st of spawnTelegraphs) {
      if (!vis.litRoomIds.has(st.roomId) && !vis.adjRoomIds.has(st.roomId)) continue;
      const p = 1 - st.life / st.maxLife;
      inkPulse(st.x,st.y,26*(1-p*.5),st.type==='shield'?jade:'#bd4836');
    }

    for (const d of drops) {
    if(d.type==='potion'||d.type==='cash'){drawLoot(d);
      } else if (d.type === 'equip') {
        const def = getItemDef(d.itemId);
        const sm = STAR_META[def ? def.star : 1];
        const bob = Math.sin(elapsedTime * 4.2 + d.x * 0.1) * 3;
        const iconC = getItemIconCanvas(d.itemId);
        ctx.save();
        inkPulse(d.x,d.y+bob,21,sm.color,.82);
        ctx.translate(d.x,d.y);ctx.scale(1/aspectX(),1);ctx.translate(-d.x,-d.y);
        if (iconC) {
          ctx.drawImage(iconC, d.x - 16, d.y - 16 + bob, 32, 32);
        }
        ctx.font = `700 12px ${FONT_JH}`; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
        ctx.strokeStyle = 'rgba(18,14,12,0.88)'; ctx.lineWidth = 3;
        const enhTxt = (d.enhance || 0) > 0 ? `+${d.enhance}` : '';
        const lbl = def ? `${sm.label} ${def.name}${enhTxt}` : '兵甲';
        ctx.strokeText(lbl, d.x, d.y + 18 + bob);
        ctx.fillStyle = sm.color;
        ctx.fillText(lbl, d.x, d.y + 18 + bob);
        ctx.restore();
      } else {
        drawCharEntity(d.x, d.y, 12, d.char, d.color, d.color, 8);
      }
    }

    drawEnemiesAndStealth();

    // Bespoke Painterly Player Skill Projectiles (pure VFX, zero Chinese characters!)
    for (const b of bullets) {
      const ang = Math.atan2(b.vy, b.vx);
      ctx.save(); ctx.translate(b.x, b.y);
      if (b.kind === 'wave') {
        // Warrior Sword-Qi Crescent Wave (裂空剑气)
        ctx.rotate(ang);
        const R = b.r * 1.15;
        ctx.fillStyle = 'rgba(22, 16, 12, 0.55)';
        ctx.beginPath(); ctx.arc(-4, 0, R + 4, -1.12, 1.12); ctx.arc(-R * 0.42, 0, R * 0.72, 1.0, -1.0, true); ctx.closePath(); ctx.fill();
        const wg = ctx.createRadialGradient(-4, 0, R * 0.35, 0, 0, R + 2);
        wg.addColorStop(0, 'rgba(234, 88, 12, 0)'); wg.addColorStop(0.55, '#ea580c'); wg.addColorStop(0.88, '#fde047'); wg.addColorStop(1, '#ffffff');
        ctx.fillStyle = wg; ctx.shadowColor = '#f97316'; ctx.shadowBlur = 16;
        ctx.beginPath(); ctx.arc(0, 0, R, -1.05, 1.05); ctx.arc(-R * 0.34, 0, R * 0.68, 0.96, -0.96, true); ctx.closePath(); ctx.fill();
        ctx.shadowBlur = 0; ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(1, 0, R, -0.88, 0.88); ctx.arc(-2, 0, R - 3.5, 0.84, -0.84, true); ctx.closePath(); ctx.fill();
      } else if (b.kind === 'peach') {
        // Spinning 5-Petal Luminous Peach Blossom Shuriken (桃花爆裂)
        const spin = elapsedTime * 16 + b.x * 0.05;
        const pg = ctx.createRadialGradient(0, 0, 2, 0, 0, b.r * 1.7);
        pg.addColorStop(0, 'rgba(255, 241, 242, 0.85)'); pg.addColorStop(0.55, 'rgba(225, 29, 72, 0.45)'); pg.addColorStop(1, 'rgba(225, 29, 72, 0)');
        ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(0, 0, b.r * 1.7, 0, Math.PI * 2); ctx.fill();
        ctx.rotate(spin);
        for (let k = 0; k < 5; k++) {
          ctx.save(); ctx.rotate((Math.PI * 2 * k) / 5);
          ctx.fillStyle = k % 2 === 0 ? '#fb7185' : '#fda4af';
          ctx.shadowColor = '#e11d48'; ctx.shadowBlur = 8;
          ctx.beginPath(); ctx.moveTo(0, -1); ctx.quadraticCurveTo(5.5, -6, 0, -b.r * 1.15); ctx.quadraticCurveTo(-5.5, -6, 0, -1); ctx.closePath(); ctx.fill();
          ctx.restore();
        }
        ctx.shadowBlur = 0; ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(0, 0, 3.2, 0, Math.PI * 2); ctx.fill();
      } else if (b.kind === 'blade') {
        // Piercing Violet-Gold Sakura Beam Lance (满级影刃连击樱芒)
        ctx.rotate(ang);
        const L = b.r * 1.85;
        ctx.fillStyle = '#181024'; ctx.globalAlpha = 0.65;
        ctx.beginPath(); ctx.moveTo(L, 0); ctx.lineTo(-L * 0.25, -8); ctx.lineTo(-L * 1.1, 0); ctx.lineTo(-L * 0.25, 8); ctx.closePath(); ctx.fill();
        ctx.globalAlpha = 1; ctx.fillStyle = '#c084fc'; ctx.shadowColor = '#a855f7'; ctx.shadowBlur = 14;
        ctx.beginPath(); ctx.moveTo(L * 0.95, 0); ctx.lineTo(-L * 0.2, -5.5); ctx.lineTo(-L * 0.95, 0); ctx.lineTo(-L * 0.2, 5.5); ctx.closePath(); ctx.fill();
        ctx.shadowBlur = 0; ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.moveTo(L * 0.85, 0); ctx.lineTo(-L * 0.1, -2.4); ctx.lineTo(-L * 0.72, 0); ctx.lineTo(-L * 0.1, 2.4); ctx.closePath(); ctx.fill();
      } else {
        // Golden-Azure Counter-Deflected Bell Orb (金钟反震弹反)
        ctx.rotate(ang);
        const rg = ctx.createRadialGradient(0, 0, 2, 0, 0, b.r * 1.8);
        rg.addColorStop(0, '#ffffff'); rg.addColorStop(0.45, '#38bdf8'); rg.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(0, 0, b.r * 1.8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(147, 197, 253, 0.55)';
        ctx.beginPath(); ctx.moveTo(b.r, 0); ctx.lineTo(-b.r * 2.2, -b.r * 0.55); ctx.lineTo(-b.r * 1.5, 0); ctx.lineTo(-b.r * 2.2, b.r * 0.55); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#e0f2fe'; ctx.strokeStyle = '#60a5fa'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(0, 0, b.r * 0.65, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }
    for(const b of enemyBullets)drawHostileShot(b);

    paintGroundArts();
    drawAllies();
    atDepth(player.y+player.r*.89,drawPlayerVFXAndBody);
    upright.sort((a,b)=>a.y-b.y);
    for(const item of upright)item.paint();
    upright.length=0;
    paintMoves();
if(atHome())canopy();

    if (player && player.downed) {
      ctx.save();
      const pulse = 24 + Math.sin(elapsedTime * 6) * 5;
      inkPulse(player.x,player.y,pulse,'#dc503e');
      let reviver = null;
      for (const a of allies.values()) {
        if (a && a.revivingAlly && a.reviveProg > 0 && (!a.reviveTargetId || a.reviveTargetId === coop.myId)) { reviver = a; break; }
      }
      if (reviver) {
        inkBrush(ctx).ring(player.x,player.y,32,jade,1,2,-Math.PI/2,Math.PI*2*reviver.reviveProg);
      }
      ctx.font = `700 14px ${FONT_JH}`; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
      ctx.strokeStyle = 'rgba(18,14,12,0.9)'; ctx.lineWidth = 3.2;
      const dTxt = reviver ? `队友正在施救 (${((1 - (reviver.reviveProg || 0)) * 5).toFixed(1)}s)` : '重伤倒地 · 等待队友靠近救援';
      ctx.strokeText(dTxt, player.x, player.y - 26); ctx.fillStyle = '#fca5a5'; ctx.fillText(dTxt, player.x, player.y - 26);
      ctx.restore();
    }
    drawVFX();

    drawRoomFogOverlay();

    for (const pt of particles) {
      const a = Math.max(0, pt.life / pt.maxLife);
      ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = pt.color;
      if(pt.kind==='shard'){
        ctx.translate(pt.x,pt.y);ctx.rotate(pt.rot);
        ctx.beginPath();ctx.moveTo(-pt.size*2,0);ctx.lineTo(0,-pt.size*.6);
        ctx.lineTo(pt.size,0);ctx.lineTo(0,pt.size*.5);ctx.closePath();ctx.fill();
        ctx.fillStyle='#fff4ca';ctx.fillRect(-pt.size,-.6,pt.size,1.2);
      }else if(pt.kind==='petal'){
        ctx.translate(pt.x, pt.y); ctx.rotate(pt.rot || 0);
        ctx.beginPath(); ctx.ellipse(0, 0, pt.size * 1.9, pt.size * 0.85, 0, 0, Math.PI * 2); ctx.fill();
      } else if (pt.kind === 'spark') {
        const ang = Math.atan2(pt.vy, pt.vx), len = Math.max(4, Math.hypot(pt.vx, pt.vy) * 0.045);
        ctx.translate(pt.x, pt.y); ctx.rotate(ang);
        ctx.strokeStyle = pt.color; ctx.lineWidth = Math.max(1.2, pt.size * 0.55); ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-len, 0); ctx.lineTo(len * 0.6, 0); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
    for (const ft of floatTexts) {
      const a=Math.max(0,ft.life/ft.maxLife);
      ctx.save();ctx.translate(ft.x,ft.y);ctx.scale(1/aspectX(),1);
      const scale=1+Math.sin(Math.min(1,(1-a)*3)*Math.PI)*(ft.crit ? .48 : .2);
      ctx.scale(scale,scale);ctx.globalAlpha=Math.min(1,a*2.6);
      ctx.font=ft.size+'px '+FONT_JH;ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.strokeStyle='#211820';ctx.lineWidth=3;ctx.lineJoin='round';ctx.strokeText(ft.text,0,0);
      ctx.fillStyle=ft.color;ctx.fillText(ft.text,0,0);ctx.restore();
    }
    ctx.restore();
    if(dungeon)driftingLeaves(hudCtx);
    drawScreenHUD(hudCtx);
  }
  function drawScreenHUD(ctx){

if(player?.kit?.cinema&&state==='playing'){
 const k=player.kit,f=k.cinema/.4;
 ctx.save();ctx.globalAlpha=Math.min(1,Math.sin(f*Math.PI)*2);
 ctx.fillStyle='#0b0a13a8';ctx.fillRect(0,0,viewW,viewH);
 const art=ASSET_IMGS.legends,i=['warrior','assassin','lancer'].indexOf(player.classId);
 const h=viewH*.64,w=h*.896,x=viewW*.13+28*f;
 ctx.fillStyle='#221713';ctx.fillRect(x,viewH*.6,w*1.85,63);
 if(isAssetReady(art))ctx.drawImage(art,i*art.width/3,0,art.width/3,art.height,x,viewH*.15,w,h);
 ctx.font='bold '+Math.round(h*.087)+'px '+FONT_JH;ctx.fillStyle='#ffdf96';
 ctx.fillText(arts[k.signature].name,x+w,viewH*.6+41);
 ctx.restore();
}
    if(statusNote && performance.now()<statusNote.until && state==='playing'){
      ctx.save();ctx.font='16px '+FONT_JH;ctx.textAlign='center';ctx.textBaseline='middle';
      const width=Math.min(viewW*.67,ctx.measureText(statusNote.text).width+28);
      ctx.fillStyle='#be9356';ctx.fillRect((viewW-width)/2-1,viewH-70,width+2,31);
      ctx.fillStyle='#1d1815';ctx.fillRect((viewW-width)/2,viewH-69,width,29);
      ctx.fillStyle='#ffe5b5';ctx.fillText(statusNote.text,viewW/2,viewH-54,width-16);
      ctx.restore();
    }
    // Subtle PC Ink Aim Reticle at Mouse Cursor (visible on both Xuan paper & dark void)
    if (state === 'playing' && mouse.active) {
      ctx.save();
      ctx.translate(Math.round(mouse.x),Math.round(mouse.y));
      const {line,dot}=inkBrush(ctx,2);
      for(const s of [-1,1])for(const k of [-1,1]){
        line(s*10,k*2,s*2,k*10,lacquer,2);line(s*10,k*2,s*2,k*10,stealthTarget?'#e55535':ivory);
      }
      dot(0,0,'#b13220',2);
      ctx.restore();
    }

    if(bossIntroState)revealLord(ctx,bossIntroState);

    if (state === 'playing') {
    drawStick(ctx);

    }

    renderMinimap();
  }

  // =========================================================================
  // --- 5-MOUNTAIN WORLD MAP USING REFERENCE ARTWORK (world_map.webp)
  // =========================================================================
  let mountainHitboxes = [];
  let mapHoverId = -1;
  let mapParallaxX = 0, mapParallaxY = 0;

  function renderWorldMap(dt) {
    worldMapAnimT += dt;
    const w = viewW, h = viewH;
    wmCtx.clearRect(0, 0, w, h);

    // Match exact CSS object-fit: cover projection of #worldMapBgImg so mountain plaques stay pinned to peaks
    const iw = (worldMapBgImg && worldMapBgImg.naturalWidth > 0) ? worldMapBgImg.naturalWidth : 1280;
    const ih = (worldMapBgImg && worldMapBgImg.naturalHeight > 0) ? worldMapBgImg.naturalHeight : 720;
    const scale = Math.max(w / iw, h / ih);
    const imgW = iw * scale, imgH = ih * scale;
    const imgX = (w - imgW) * 0.5, imgY = (h - imgH) * 0.5;

    // Subtle animated ethereal cloud wisps drifting over the mountain valleys
    wmCtx.save();
    for (let i = 0; i < 3; i++) {
      const mx = ((worldMapAnimT * (14 + i * 6) + i * w * 0.38) % (w + 360)) - 180;
      const my = h * (0.34 + i * 0.22);
      const mg = wmCtx.createRadialGradient(mx, my, 12, mx, my, 190);
      mg.addColorStop(0, 'rgba(255, 253, 246, 0.24)');
      mg.addColorStop(1, 'rgba(255, 253, 246, 0)');
      wmCtx.fillStyle = mg;
      wmCtx.beginPath(); wmCtx.ellipse(mx, my, 210, 42, 0, 0, Math.PI * 2); wmCtx.fill();
    }
    wmCtx.restore();

    // Inner Xuan scroll border
    wmCtx.strokeStyle = 'rgba(28, 25, 23, 0.24)'; wmCtx.lineWidth = 2;
    wmCtx.strokeRect(10, 10, w - 20, h - 20);

    const slot = activeSlotIdx >= 0 ? saveSlots[activeSlotIdx] : null;
    const clearedSet = new Set(slot ? (slot.clearedMountains || []) : []);

    // Direct Building & Mountain Peak Interactive Regions (exact yellow-reference polygons, NO cards, NO visible yellow lines!)
    mountainHitboxes = [];
    MOUNTAINS.forEach((m, idx) => {
      const cx = imgX + m.u * imgW;
      const cy = imgY + m.v * imgH;
      const lx = imgX + (m.labelU !== undefined ? m.labelU : m.u) * imgW;
      const ly = imgY + (m.labelV !== undefined ? m.labelV : m.v) * imgH;
      const pts = (m.poly || []).map(([pu, pv]) => [imgX + pu * imgW, imgY + pv * imgH]);
      const isCleared = clearedSet.has(m.id);
      const isUnlocked = m.playable && isMountainUnlocked(idx);
      const isHover = mapHoverId === m.id;
      mountainHitboxes.push({ id: m.id, pts, plaque: { x: lx - 56, y: ly - 18, w: 112, h: 36 } });

      wmCtx.save();
      // Subtle translucent golden mist glow ONLY when hovering over that mountain/building region (no yellow border line!)
      if (pts.length >= 3 && isHover) {
        wmCtx.save();
        wmCtx.beginPath();
        pts.forEach(([x, y], i) => (i === 0 ? wmCtx.moveTo(x, y) : wmCtx.lineTo(x, y)));
        wmCtx.closePath();
        const sg = wmCtx.createRadialGradient(cx, cy, 12, cx, cy, Math.max(imgW, imgH) * 0.22);
        sg.addColorStop(0, isUnlocked ? 'rgba(254, 240, 138, 0.24)' : 'rgba(255, 255, 255, 0.14)');
        sg.addColorStop(1, 'rgba(255, 255, 255, 0.02)');
        wmCtx.fillStyle = sg; wmCtx.fill();
        wmCtx.restore();
      }

      // Crisp Pixel-Ink Xuan-Paper Plaque beside each mountain
      const lift = isHover ? -2 : 0;
      wmCtx.font = `700 ${isHover ? 20 : 19}px ${FONT_JH}`;
      wmCtx.textAlign = 'center'; wmCtx.textBaseline = 'middle';
      const txtW = wmCtx.measureText(m.name).width;
      const boxW = Math.round(txtW + 42), boxH = 30;
      const bx = Math.round(lx - boxW * 0.5), by = Math.round(ly - boxH * 0.5 + lift);
      wmCtx.fillStyle = '#1b1917';
      wmCtx.fillRect(bx + 3, by + 3, boxW, boxH);
      wmCtx.fillStyle = isHover ? '#f4efe4' : '#e9e3d5';
      wmCtx.fillRect(bx, by, boxW, boxH);
      wmCtx.strokeStyle = isHover ? '#a3352b' : '#1b1917'; wmCtx.lineWidth = 2;
      wmCtx.strokeRect(bx, by, boxW, boxH);
      wmCtx.fillStyle = isUnlocked ? '#1b1917' : '#8c857a';
      wmCtx.fillText(m.name, bx + (boxW - 22) * 0.5, by + boxH * 0.5 + 1);

      // Square Cinnabar Pixel Seal inside plaque ('破' if cleared, seal if unlocked, '锁' if locked)
      const sealX = bx + boxW - 15;
      const sealY = by + boxH * 0.5;
      wmCtx.fillStyle = isCleared ? '#74241d' : (isUnlocked ? '#a3352b' : '#8c857a');
      wmCtx.fillRect(sealX - 9, sealY - 9, 18, 18);
      wmCtx.strokeStyle = '#f4efe4'; wmCtx.lineWidth = 1;
      wmCtx.strokeRect(sealX - 8, sealY - 8, 16, 16);
      wmCtx.fillStyle = '#f4efe4'; wmCtx.font = `700 12px ${FONT_JH}`;
      wmCtx.fillText(isCleared ? '破' : (isUnlocked ? m.seal : '锁'), sealX, sealY + 0.5);

      // Subtle status hint underneath ONLY when hovered
      if (isHover) {
        wmCtx.font = `700 13px ${FONT_JH}`;
        wmCtx.strokeStyle = 'rgba(255, 250, 232, 0.92)'; wmCtx.lineWidth = 3.2;
        const prevName = idx > 0 ? MOUNTAINS[idx - 1].name : '';
        const sub = isCleared
          ? `已破 · 推荐Lv.${m.minLv}+ · 点击重游`
          : (isUnlocked ? `第 ${idx + 1} 关 · 推荐Lv.${m.minLv}+ · 点击入局` : `需先破「${prevName}」解锁`);
        wmCtx.strokeText(sub, lx, ly + 20);
        wmCtx.fillStyle = isCleared ? '#15803d' : (isUnlocked ? '#991b1b' : '#57534e');
        wmCtx.fillText(sub, lx, ly + 20);
      }
      wmCtx.restore();
    });
  }

  function playJianghuTransition(seal, title, sub, onMidpoint) {
    jhSeal.textContent = seal; jhTitle.textContent = title.split('').join(' '); jhSub.textContent = sub;
    jianghuTransition.classList.add('show'); SFX.array();
    const token=++transitionId;
    setTimeout(()=>{
      if(transitionId!==token)return;
      if(onMidpoint)onMidpoint();
      setTimeout(()=>{if(transitionId===token)jianghuTransition.classList.remove('show')},520);
    },isCoopGuest()?0:620);
  }

  // =========================================================================
  // --- UI, BOSS HUD BAR, SAVE SLOTS & MODALS
  // =========================================================================
  function setHudText(node,value){if(node.textContent!==String(value))node.textContent=value}
  function updateHUD() {
    if (!player || !dungeon) return;
    if(hudTop.dataset.hero!==player.classId)hudTop.dataset.hero=player.classId;
    hpFill.style.width = `${Math.max(0, Math.min(100, (player.hp / player.maxHp) * 100))}%`;
    setHudText(hpText,`${Math.ceil(player.hp)}/${player.maxHp}`);
const [label,key,max,tint]=gauge(),v=Math.floor(player.kit[key]);
const bar=el('energy');bar.style.setProperty('--ink',tint);bar.style.setProperty('--level',v*100/max+'%');
setHudText(bar,label+' '+v+' / '+max+(key==='will'?'　'+player.kit.stance+'势':key==='momentum'&&player.kit.discount?'　减耗':''));

    const isMaxLv = (player.level || 1) >= MAX_PLAYER_LEVEL;
    const needXp = getXpNeeded(player.level || 1);
    const xpPct = isMaxLv ? 100 : Math.max(0, Math.min(100, ((player.xp || 0) / needXp) * 100));
    xpFill.style.width = `${xpPct}%`;
    setHudText(xpText,isMaxLv ? `Lv.${MAX_PLAYER_LEVEL} 满级` : `Lv.${player.level || 1} ${Math.floor(xpPct)}%`);
    setHudText(hudLevelBadge,`Lv.${player.level || 1}`);
    setHudText(hudCopperText,String(player.copper || 0));

    if (player.shieldHp > 0) { shieldRow.classList.remove('hidden'); shFill.style.width = `${Math.min(100, (player.shieldHp / 40) * 100)}%`; setHudText(shText,Math.round(player.shieldHp)); }
    else shieldRow.classList.add('hidden');

    const cls = CLASSES[player.classId];
    const wDef = getEquippedWeapon(player), wSm = STAR_META[wDef.star];
    const wEnh = player.equippedWeaponEnhance || 0;
    setHudText(classBadge,cls.name); classBadge.style.color = cls.color;
    setHudText(weaponNameEl,`${wSm.label} ${wDef.name}${wEnh > 0 ? ` +${wEnh}` : ''}`);
    weaponNameEl.style.color = wSm.color;
    setHudText(regenHudEl,player.hpRegen > 0 ? `回复 ${player.hpRegen}/秒` : '');

    const mt = MOUNTAINS[currentMountainIdx], curRoom = dungeon.rooms[dungeon.currentRoomId];
    if(!atHome())setHudText(roomTitle,`${mt.name} · 第${currentFloor}层 · ${curRoom ? curRoom.name : '石廊'}`);
    if (curRoom&&!atHome()) {
      const qgTag = player.isQinggong ? ' · 轻功疾行' : '';
      if (curRoom.type === 'normal' || curRoom.type === 'boss') {
        if (curRoom.cleared) setHudText(roomSub,`已肃清 · 斩敌 ${kills}${qgTag}`);
        else if (curRoom.state === 'stealth') setHudText(roomSub,`潜行中 · 避开扇形视野或主动出手${qgTag}`);
        else setHudText(roomSub,`封门激战 · 剩余 ${getRoomEnemiesCount(curRoom.id) + curRoom.remainingToSpawn} 敌 · 斩敌 ${kills}`);
      } else setHudText(roomSub,`无害区 · 可自由探索 · 斩敌 ${kills}${qgTag}`);
    }

    // Top-of-Screen Boss HP Bar (v0.0.4.8)
    const activeBoss = enemies.find(e => e.hp > 0 && e.roomId === dungeon.currentRoomId && (e.type === 'miniboss' || e.type === 'boss' || e.type === 'demon'));
    hudTop.classList.toggle('lord-active',!!activeBoss&&state==='playing');
    if (activeBoss && state === 'playing') {
      const tier='tier-'+activeBoss.type;
      if(!bossHudBar.classList.contains(tier)){
        bossHudBar.classList.remove('tier-miniboss','tier-boss','tier-demon');
        bossHudBar.classList.add(tier);
      }
      bossHudBar.classList.remove('hidden');
      const name=activeBoss.type==='miniboss'?'巡山悍将':lord(activeBoss.type).name;
      const telegraph=activeBoss.telegraph;
      setHudText(bossHudName,name+(telegraph?.kind==='court'?' · '+telegraph.label:''));
      setHudText(bossHudHpNum,`${Math.ceil(activeBoss.hp)} / ${activeBoss.maxHp}`);
      const pct = `${Math.max(0, Math.min(100, (activeBoss.hp / activeBoss.maxHp) * 100))}%`;
      bossHudFill.style.width = pct; bossHudTrail.style.width = pct;
    } else bossHudBar.classList.add('hidden');
  }

  function renderSaveSlots() {
    saveGrid.innerHTML = '';
    for (let i = 0; i < 6; i++) {
      const slot = saveSlots[i], div = document.createElement('div');
      div.className = 'save-slot' + (slot ? '' : ' empty');
      if (!slot) {
        div.innerHTML = `<div class="save-slot-idx">卷 ${'一二三四五六'[i]}</div><strong>＋</strong><div class="save-meta">新建角色</div>`;
        div.addEventListener('click', () => { initAudio(); activeSlotIdx = i; openClassSelect(); });
      } else {
        const cls = CLASSES[slot.classId] || CLASSES.warrior, clearedCnt = (slot.clearedMountains || []).length;
        const lv = slot.level || 1;
        const wDef = getItemDef(slot.equippedWeaponId) || getItemDef(DEFAULT_WEAPON_ID[cls.id]);
        const copperVal = slot.copper || 0;
        div.innerHTML = `
          <div class="save-slot-head"><span class="save-slot-idx">卷 ${'一二三四五六'[i]}　${cls.name} · Lv.${lv}</span><button class="save-slot-del">删档</button></div>
          <div class="save-slot-main"><i class="save-art ${cls.id}"></i><div class="save-meta">${STAR_META[wDef.star].label} ${wDef.name}${slot.equippedWeaponEnhance?' +'+slot.equippedWeaponEnhance:''}<br>铜币 ${copperVal}<br>破山 ${clearedCnt}/5 · 斩 ${slot.kills||0}</div></div>`;
        div.querySelector('.save-slot-del').addEventListener('click', (ev) => {
          ev.stopPropagation();
          if (confirm(`确定删除档位 ${i + 1}（${cls.name}）吗？`)) { saveSlots[i] = null; saveStorage(SAVE_SLOTS_KEY, saveSlots); renderSaveSlots(); }
        });
        div.addEventListener('click', () => {
          initAudio(); activeSlotIdx = i;
          enterYard(slot);
        });
      }
      saveGrid.appendChild(div);
    }
  }

  function openSaveSelect(purpose = 'solo') {
    saveSelectPurpose = purpose;
    if(saveOverlayTitle)saveOverlayTitle.textContent='选 择 存 档';
    if(saveOverlaySub)saveOverlaySub.textContent='空档新建角色 · 选择已有存档返回听风别院';
    hideAllOverlays();
    state = 'saves';
    renderSaveSlots();
    saveOverlay.classList.remove('hidden');
  }

  function buildClassSelectUI() {
    classGrid.innerHTML = '';
    Object.values(CLASSES).forEach((cls) => {
      const card = document.createElement('button');
      card.className = 'class-card';
      const [job,action]={
        warrior:['重剑','正面完美格挡触发盾反，积满战意强化旋斩。'],
assassin:['太刀','背刺回息，蓄力一闪，残影随身仿斩。'],
lancer:['长枪','游身变招，枪尖积势。六势精准蓄力惊龙破。']
      }[cls.id];
      card.innerHTML=`<div class="identity">${cls.name}<small>${job}</small></div><canvas width="344" height="384"></canvas>
        <div class="stats">气血 ${cls.hp}　攻击 ${cls.dmgBase}　身法 ${cls.moveSpeed}</div>
        <div class="class-desc">${action}</div>`;
      card.addEventListener('click', () => {
        initAudio();
        const newSlot = {
          classId: cls.id, difficulty: 'normal',
          level: 1, xp: 0, copper: 0,
          equippedWeaponId: DEFAULT_WEAPON_ID[cls.id], equippedWeaponEnhance: 0,
          equippedArmorId: null, equippedArmorEnhance: 0, equipStash: [],
          artsVersion:3,weaponTier: 0, arts:[],slots:[null,null,null,null], clearedMountains: [], kills: 0, updatedAt: Date.now()
        };
        saveSlots[activeSlotIdx] = newSlot; saveStorage(SAVE_SLOTS_KEY, saveSlots);
        enterYard(newSlot);
      });
      classGrid.appendChild(card);
    });
  }

  function refreshMapTopBar() {
    if (!player) return;
    const cls = CLASSES[player.classId];
    const wDef = getEquippedWeapon(player);
    const wEnh = player.equippedWeaponEnhance || 0;
    mapSaveInfo.textContent = `档位 ${activeSlotIdx + 1} · ${cls.name} · Lv.${player.level || 1} · ${STAR_META[wDef.star].label}${wDef.name}${wEnh > 0 ? `+${wEnh}` : ''}`;
    if (mapCopperText) mapCopperText.textContent = String(player.copper || 0);

  }

  function hydratePlayerFromSlot(slot) {

    player = createPlayer(slot.classId);
    player.level = Math.max(1, Math.min(MAX_PLAYER_LEVEL, slot.level || 1));
    player.xp = Math.max(0, slot.xp || 0);
    player.copper = Math.max(0, slot.copper || 0);
    const savedW = getItemDef(slot.equippedWeaponId);
    player.equippedWeaponId = (savedW && savedW.slot === 'weapon' && savedW.classId === player.classId) ? savedW.id : DEFAULT_WEAPON_ID[player.classId];
    const wDef = getItemDef(player.equippedWeaponId);
    player.equippedWeaponEnhance = Math.max(0, Math.min(getMaxEnhanceLv(wDef.star), slot.equippedWeaponEnhance || 0));
    player.equippedWeaponAffixes = wDef.star >= 5
      ? (Array.isArray(slot.equippedWeaponAffixes) && slot.equippedWeaponAffixes.length > 0 ? slot.equippedWeaponAffixes.map(a => ({ ...a })) : rollItemAffixes(wDef))
      : null;
    const savedA = getItemDef(slot.equippedArmorId);
    player.equippedArmorId = (savedA && savedA.slot === 'armor') ? savedA.id : null;
    player.equippedArmorEnhance = savedA ? Math.max(0, Math.min(getMaxEnhanceLv(savedA.star), slot.equippedArmorEnhance || 0)) : 0;
    player.equippedArmorAffixes = (savedA && savedA.star >= 5)
      ? (Array.isArray(slot.equippedArmorAffixes) && slot.equippedArmorAffixes.length > 0 ? slot.equippedArmorAffixes.map(a => ({ ...a })) : rollItemAffixes(savedA))
      : null;
    player.equipStash = Array.isArray(slot.equipStash)
      ? slot.equipStash.filter(it => it && getItemDef(it.itemId)).map(it => {
          const d = getItemDef(it.itemId);
          return {
            uid: it.uid || `eq_${++nextItemUid}`,
            itemId: d.id,
            locked: d.star >= 5 ? (it.locked !== false) : !!it.locked,
            enhance: Math.max(0, Math.min(getMaxEnhanceLv(d.star), it.enhance || 0)),
            affixes: d.star >= 5
              ? (Array.isArray(it.affixes) && it.affixes.length > 0 ? it.affixes.map(a => ({ ...a })) : rollItemAffixes(d))
              : null
          };
        })
      : [];
    restoreBook(slot);

    kills = slot.kills || 0;
    recalcPlayerStats(player, false);
  }

  function openMountains(slot) {
    hideAllOverlays(); state = 'map';
    refreshMapTopBar();
    const clearedCnt = (slot.clearedMountains || []).length;
    const nextMt = MOUNTAINS[Math.min(MOUNTAINS.length - 1, clearedCnt)];
    if (isCoopHost()) {
      mapBottomHint.textContent = '房主选山后，待全员准备再出征';
    } else if (isCoopGuest()) {
      mapBottomHint.textContent = `联机队友模式 · 等待房主选择山峰入局…（期间可整理背包 / 强化装备）`;
    } else {
      mapBottomHint.textContent = clearedCnt >= MOUNTAINS.length
        ? `五岳尽破 (${clearedCnt}/5) · 任选山峰再赴江湖（怪物随等级动态成长）`
        : `已破 ${clearedCnt}/5 山 · 下一目标：「${nextMt.name}」（推荐Lv.${nextMt.minLv}+）`;
    }
    mapOverlay.classList.remove('hidden'); syncClassControls();
  }

  function enterMountainStage(mountainIdx, syncedPayload = null, confirmed=false) {
    if(departing||rally&&!confirmed&&!syncedPayload)return;
    const mt = MOUNTAINS[mountainIdx];
    if (!mt || !mt.playable) { SFX.block(); mapBottomHint.textContent = `「${mt ? mt.name : ''}」迷雾未散，敬请期待后续更新`; return; }
    if (!syncedPayload && isCoopGuest()) {
      SFX.block();
      mapBottomHint.textContent = `联机队友模式 · 请等待房主选择山峰同步入局`;
      return;
    }
    if (!syncedPayload && !isMountainUnlocked(mountainIdx)) {
      SFX.block();
      const prevMt = MOUNTAINS[mountainIdx - 1];
      mapBottomHint.textContent = `「${mt.name}」尚未解锁 · 请先通关「${prevMt ? prevMt.name : '上一关'}」`;
      return;
    }
    pruneStaleCoopPeers();
    if(atHome()&&coop.role==='host'&&[...coop.conns.values()].some(c=>!c.open)){mapBottomHint.textContent='有队友正在连接，请稍后出征';return}
    if(atHome()){
      if(!syncedPayload&&isCoopHost()&&!confirmed)return askParty(mountainIdx);
      clearRally();departing=true;practice=null;persistActiveSlot();hideAllOverlays();cancelControls();
endLesson();
      hydratePlayerFromSlot(saveSlots[activeSlotIdx]);clearMoves();state='departing';syncClassControls();
      dungeon=null;
    }
    currentMountainIdx = mountainIdx; currentFloor = syncedPayload ? (syncedPayload.floorNum || 1) : 1; elapsedTime = 0;
    player.bellCritBonus = 0;
    player.runTempBuffs = { dmgPct: 0, hpPct: 0, critChance: 0, critMult: 0, moveSpeed: 0, atkSpd: 0, defAdd: 0, thornsAdd: 0 };

    recalcPlayerStats(player, false);
    player.hp = player.maxHp; player.shieldHp = 0; player.noHealTimer = 0; player.kit=newKit();
    player.downed = false; player.revivingAlly = false; player.reviveTimer = 0;
    player.potions = 0; player.potionCd = 0;
    bossIntroState = null; executionState = null;
    toggleStealth(false);
    playJianghuTransition(mt.seal, mt.name, `第 ${currentFloor} 层 · ${mt.subtitle}`, () => {
      hideAllOverlays();
      if (syncedPayload) applySyncedDungeon(syncedPayload);
      else {
        generateDungeonFloor(mountainIdx, 1);
        if (isCoopHost()) {
          coopSend({ type: 'start_dungeon', mountainIdx, diff: coop.diff, payload: serializeDungeonPayload() });
        }
      }
      state = 'playing'; syncClassControls();
      showBanner(`${mt.name} · 第 ${currentFloor} 层`, 1.8); updateHUD(); lastTime = performance.now();
      departing=false;
      sendPlayerStateNow();

    });
  }

  function leaveStageToMap() {
    if(isCoopLive()){stageCommand('map');return}
    persistActiveSlot();
    const mt = MOUNTAINS[currentMountainIdx];
    playJianghuTransition('归', '凯 旋 离 山', `已破 ${mt.name}，重返听风别院`, () => {
      dungeon = null; resetAllWeaponHolds();
      if (activeSlotIdx >= 0 && saveSlots[activeSlotIdx]) enterYard(saveSlots[activeSlotIdx]);
      else { hideAllOverlays(); state = 'start'; startOverlay.classList.remove('hidden'); syncClassControls(); }
    });
  }

  function resolveForgeTarget(target) {
    if (!player || !target) return null;
    if (target.kind === 'weapon') {
      const def = getEquippedWeapon(player);
      return { kind: 'weapon', def, enhance: player.equippedWeaponEnhance || 0, affixes: player.equippedWeaponAffixes || null, label: '当前穿戴武器' };
    }
    if (target.kind === 'armor') {
      const def = getEquippedArmor(player);
      if (!def) return null;
      return { kind: 'armor', def, enhance: player.equippedArmorEnhance || 0, affixes: player.equippedArmorAffixes || null, label: '当前穿戴护甲' };
    }
    if (target.kind === 'stash') {
      const entry = (player.equipStash || []).find(it => it.uid === target.uid);
      if (!entry) return null;
      const def = getItemDef(entry.itemId);
      if (!def) return null;
      return { kind: 'stash', uid: entry.uid, entry, def, enhance: entry.enhance || 0, affixes: entry.affixes || null, label: '行囊中装备' };
    }
    return null;
  }

  function enhanceTargetItem(target) {
    const info = resolveForgeTarget(target);
    if (!info) { SFX.block(); return false; }
    const maxEnh = getMaxEnhanceLv(info.def.star);
    if (info.enhance >= maxEnh) { SFX.block(); return false; }
    const cost = getEnhanceCost(info.def.star, info.enhance);
    if ((player.copper || 0) < cost) { SFX.block(); return false; }

    player.copper -= cost;
    if (info.kind === 'weapon') {
      player.equippedWeaponEnhance = info.enhance + 1;
      recalcPlayerStats(player, true);
    } else if (info.kind === 'armor') {
      player.equippedArmorEnhance = info.enhance + 1;
      recalcPlayerStats(player, true);
    } else if (info.kind === 'stash' && info.entry) {
      info.entry.enhance = info.enhance + 1;
    }
    persistActiveSlot();
    SFX.upgrade();
    refreshMapTopBar();
    updateHUD();
    if (state === 'equip') renderEquipmentModal();
    if (state === 'forge') renderForgeModal();
    return true;
  }

  function buildEquippedCardsHTML(mode = 'equip') {
    const wDef = getEquippedWeapon(player), wSm = STAR_META[wDef.star];
    const wEnh = player.equippedWeaponEnhance || 0, wMax = getMaxEnhanceLv(wDef.star);
    const wCost = getEnhanceCost(wDef.star, wEnh);
    const aDef = getEquippedArmor(player), aSm = aDef ? STAR_META[aDef.star] : null;
    const aEnh = aDef ? (player.equippedArmorEnhance || 0) : 0, aMax = aDef ? getMaxEnhanceLv(aDef.star) : 5;
    const aCost = aDef ? getEnhanceCost(aDef.star, aEnh) : 0;
    const isForge = mode === 'forge';
    const wSelCls = isForge ? (' forge-pick' + (forgeSelectedTarget && forgeSelectedTarget.kind === 'weapon' ? ' forge-selected' : '')) : '';
    const aSelCls = isForge && aDef ? (' forge-pick' + (forgeSelectedTarget && forgeSelectedTarget.kind === 'armor' ? ' forge-selected' : '')) : '';

    return `
      <div class="equip-slot-card${wSelCls}" id="${isForge ? 'forgePickWeapon' : 'equipCardWeapon'}" style="border-color:${wSm.border}">
        <div class="equip-slot-icon" style="border-color:${wSm.border}">${getItemIconHtml(wDef.id)}</div>
        <div style="min-width:0;flex:1;">
          <div class="equip-slot-type">
            <span>武器</span>
            <span class="star-tag" style="background:${wSm.bg};color:${wSm.color}">${wSm.label}</span>
            <span style="color:#fde047;">+${wEnh}/${wMax}</span>
            ${wDef.style ? `<span style="color:#fde68a;">【${wDef.style}】</span>` : ''}
          </div>
          <div class="equip-slot-name" style="color:${wSm.color}">${wDef.name}${wEnh > 0 ? ` +${wEnh}` : ''}</div>
          <div class="equip-slot-desc">${formatItemStatsText(wDef, wEnh)}</div>
          ${renderAffixPillsHTML(wDef, player.equippedWeaponAffixes, wEnh)}

        </div>
        ${!isForge ? `<button class="eq-act-btn enhance" id="btnEnhEquipWeapon" style="padding:3px 8px;font-size:12px;" ${(wEnh >= wMax || (player.copper || 0) < wCost) ? 'disabled' : ''}>${wEnh >= wMax ? '满强' : `强化-${wCost}`}</button>` : ''}
      </div>
      <div class="equip-slot-card${aDef ? '' : ' empty'}${aSelCls}" id="${isForge ? 'forgePickArmor' : 'equipCardArmor'}" style="${aDef ? `border-color:${aSm.border}` : ''}">
        <div class="equip-slot-icon" style="${aDef ? `border-color:${aSm.border}` : ''}">
          ${aDef ? getItemIconHtml(aDef.id) : `<span style="font-size:22px;color:#78716c;">甲</span>`}
        </div>
        <div style="min-width:0;flex:1;">
          <div class="equip-slot-type">
            <span>护甲</span>
            ${aDef ? `<span class="star-tag" style="background:${aSm.bg};color:${aSm.color}">${aSm.label}</span><span style="color:#fde047;">+${aEnh}/${aMax}</span>` : ''}
            ${aDef && aDef.style ? `<span style="color:#fde68a;">【${aDef.style}】</span>` : ''}
          </div>
          <div class="equip-slot-name" style="color:${aDef ? aSm.color : '#a8a29e'}">${aDef ? `${aDef.name}${aEnh > 0 ? ` +${aEnh}` : ''}` : '未穿戴护甲'}</div>
          <div class="equip-slot-desc">${aDef ? formatItemStatsText(aDef, aEnh) : '全职业通用 · 可从行囊穿戴'}</div>
          ${aDef ? renderAffixPillsHTML(aDef, player.equippedArmorAffixes, aEnh) : ''}

        </div>
        ${(!isForge && aDef) ? `<div style="display:flex;flex-direction:column;gap:4px;flex-shrink:0;">
          <button class="eq-act-btn enhance" id="btnEnhEquipArmor" style="padding:3px 8px;font-size:12px;" ${(aEnh >= aMax || (player.copper || 0) < aCost) ? 'disabled' : ''}>${aEnh >= aMax ? '满强' : `强化-${aCost}`}</button>
          <button class="equip-unequip-btn" id="btnUnequipArmor">卸下</button>
        </div>` : ''}
      </div>`;
  }

  // Party controls are ordered by the host. A bag is only a local overlay.
  let teamBag=false, pausedScene='', transitionId=0, floorSerial=0;
  function cancelControls(){
    resetAllWeaponHolds();
    for(const k in keys)keys[k]=false;
    mouse.leftDown=mouse.rightDown=false;
    joyMove.active=false;joyMove.id=null;layoutJoysticks();
    aimDrag=null;cancelHold();el('cancelArt').hidden=true;
  }
  function dismissTeamBag(){
    if(!teamBag)return;
    teamBag=false;equipOverlay.classList.add('hidden');
    cancelControls();
  }
  function setTeamPause(on){
    if(!dungeon||!player||state==='gameover'||(state==='pause')===on)return;
    if(on){
      dismissTeamBag();
      if(panelMode)closePane();
      charStatsOverlay.classList.add('hidden');
      pausedScene=state==='char_stats'?'playing':state;
      cancelControls();showPause();
    }else{
      settingsOverlay.classList.add('hidden');pauseOverlay.classList.add('hidden');
      state=pausedScene||'playing';pausedScene='';
      cancelControls();syncClassControls();lastTime=performance.now();
    }
  }
  function stageCommand(cmd,remote=false){
    if(!dungeon)return;
    if(isCoopGuest()&&!remote){
      coopSend({type:'party_request',cmd,trip:dungeon.trip});return;
    }
    if(isCoopHost())coopSend({type:'party_action',cmd,trip:dungeon.trip});
    if(cmd==='pause'||cmd==='resume'){setTeamPause(cmd==='pause');return}
    if(cmd!=='map')return;
    ++transitionId;jianghuTransition.classList.remove('show');
    dismissTeamBag();pausedScene='';cancelControls();persistActiveSlot();
    dungeon=null;bossIntroState=null;executionState=null;stealthKillState=null;
    enemies=[];drops=[];enemyBullets=[];bullets=[];vfx=[];spawnTelegraphs=[];
    allies.clear();bannerTimer=0;waveBanner.classList.add('hidden');
    const slot=saveSlots[activeSlotIdx];
    if(slot)enterYard(slot);
    else{hideAllOverlays();state='start';startOverlay.classList.remove('hidden');syncClassControls()}
  }
  function openPauseModal(){
    if(state!=='playing'||teamBag)return;
    if(!atHome()&&isCoopLive())stageCommand('pause');else showPause();
  }
  // Each discarded item has one host-owned lifetime and exactly one winner.
  function putSharedItem(m,owner){
    if(!dungeon||!getItemDef(m.itemId)||!Number.isFinite(m.x)||!Number.isFinite(m.y))return;
    const id=owner+'/'+m.ticket;
    const seen=dungeon.sharedIds??=new Set();
    if(seen.has(id))return;
    seen.add(id);
    const d=spawnGroundEquipDrop(m.x,m.y,m.itemId,owner===coop.myId?1.4:.25,m.enhance,m.affixes);
    d.shared=id;d.owner=owner;
    if(isCoopHost())coopSend({...m,type:'share_spawn',owner,affixes:d.affixes,trip:dungeon.trip});
  }
  function claimShared(d,winner){
    if(!isCoopHost()||!drops.includes(d))return;
    if(winner===coop.myId){
      if(!receiveGroundItem(d))return;
    }else{
      const a=allies.get(winner);
      if(!a||a.downed||Math.hypot(a.tx-d.x,a.ty-d.y)>78){
        coopSendTo(winner,{type:'share_retry',id:d.shared,trip:dungeon.trip});return;
      }
    }
    drops.splice(drops.indexOf(d),1);
    coopSend({type:'share_taken',id:d.shared,winner,trip:dungeon.trip});
  }
  function receiveGroundItem(d){
    const res=addItemToStash(d.itemId,d.enhance||0,d.affixes||null);
    if(!res.ok)return false;
    const sm=STAR_META[res.def.star];
    SFX.upgrade();
    vfx.push({type:'ring',x:d.x,y:d.y,r:8,maxR:54,color:sm.color,life:.38,maxLife:.38,lineW:3});
    showStatus(`拾取 ${sm.label} ${res.def.name}${d.enhance?' +'+d.enhance:''}${res.def.star>=5?' (已自动锁定)':''}`);
    if(teamBag)renderEquipmentModal();
    return true;
  }
  function partyMessage(m,sender){
    if(!m||!(m.type?.startsWith?.('share_')||m.type==='party_action'||m.type==='party_request'))return false;
    if(!dungeon||m.trip!==dungeon.trip)return true;
    if(m.type==='party_request'&&isCoopHost()&&sender){
      if(['pause','resume','map'].includes(m.cmd))stageCommand(m.cmd);
    }else if(m.type==='party_action'&&isCoopGuest())stageCommand(m.cmd,true);
    else if(m.type==='share_offer'&&isCoopHost()&&sender)putSharedItem(m,sender);
    else if(m.type==='share_spawn'&&isCoopGuest())putSharedItem(m,m.owner);
    else{
      const d=drops.find(u=>u.shared&&u.shared===m.id);
      if(!d)return true;
      if(m.type==='share_claim'&&isCoopHost()&&sender)claimShared(d,sender);
      if(m.type==='share_retry'&&isCoopGuest()){d.claiming=false;d.pickupDelay=.18}
      if(m.type==='share_taken'&&isCoopGuest()){
        drops.splice(drops.indexOf(d),1);
        if(m.winner===coop.myId&&!receiveGroundItem(d))offerItem(d);
      }
    }
    return true;
  }
  function offerItem(d){
    const m={type:'share_offer',ticket:++floorSerial,trip:dungeon.trip,itemId:d.itemId,
      x:d.x,y:d.y,enhance:d.enhance,affixes:d.affixes};
    if(isCoopHost())putSharedItem(m,coop.myId);else coopSend(m);
  }


  function openEquipModal(fromState) {
    if (!player) return;
    equipReturnState = fromState || state;
    teamBag=isCoopLive()&&equipReturnState==='playing';
    if(teamBag)cancelControls();else{state='equip';resetAllWeaponHolds()}
    const closeBtn = document.getElementById('btnCloseEquip');
    if (closeBtn) closeBtn.textContent = atHome()&&equipReturnState==='playing'?'返回别院':teamBag?'返回战斗 · 联机未暂停':equipReturnState === 'map' ? '返 回 五 岳' : '返 回 地 牢';
    renderEquipmentModal();
    equipOverlay.classList.remove('hidden');
  }
  function closeEquipModal() {
    if(teamBag){dismissTeamBag();updateHUD();return}
    equipOverlay.classList.add('hidden');
    state = equipReturnState || 'playing';
    if (state === 'map') refreshMapTopBar();
    else updateHUD();
    lastTime = performance.now();
  }
  function openForgeModal() {
    if (!player) return;
    fromSmith=state==='playing'&&atHome();el('btnCloseForge').textContent=fromSmith?'返回别院':'返回五岳';
    state = 'forge';
    forgeSelectedTarget = { kind: 'weapon' };
    renderForgeModal();
    equipUpgradeOverlay.classList.remove('hidden');
  }
  function closeForgeModal() {
    equipUpgradeOverlay.classList.add('hidden');
    if(fromSmith)return returnHome();
    state = 'map';
    refreshMapTopBar();
  }

  function renderForgeModal() {
    if (!player) return;
    const cls = CLASSES[player.classId];
    forgeHeroMeta.textContent = `${cls.name} · Lv.${player.level || 1} / ${MAX_PLAYER_LEVEL}`;
    forgeCopperText.textContent = String(player.copper || 0);
    forgeEquippedGrid.innerHTML = buildEquippedCardsHTML('forge');

    const pickW = document.getElementById('forgePickWeapon');
    if (pickW) pickW.addEventListener('click', () => { forgeSelectedTarget = { kind: 'weapon' }; SFX.sheathClick(); renderForgeModal(); });
    const pickA = document.getElementById('forgePickArmor');
    if (pickA && player.equippedArmorId) pickA.addEventListener('click', () => { forgeSelectedTarget = { kind: 'armor' }; SFX.sheathClick(); renderForgeModal(); });

    // Selected target anvil preview panel
    const info = resolveForgeTarget(forgeSelectedTarget);
    if (!info) {
      forgeTargetPanel.className = 'forge-panel empty-hint';
      forgeTargetPanel.innerHTML = '点击上方穿戴装备或下方行囊装备，消耗铜币淬炼强化（每级主属性 +5%）';
    } else {
      const def = info.def, sm = STAR_META[def.star];
      const curEnh = info.enhance, maxEnh = getMaxEnhanceLv(def.star);
      const isMax = curEnh >= maxEnh;
      const cost = getEnhanceCost(def.star, curEnh);
      const canAfford = (player.copper || 0) >= cost;
      const curSt = getEnhancedItemStats(def, curEnh);
      const nxtSt = getEnhancedItemStats(def, curEnh + 1);
      const affixBonusHint = (def.star >= 5 && !isMax) ? ' · 5★专属词条同步成长(+4%/级)' : '';
      const previewDiff = isMax
        ? '已达该星级最高强化上限'
        : (def.slot === 'weapon'
          ? `强化预览：攻击伤害 ${curSt.dmg} → ${nxtSt.dmg}${affixBonusHint}`
          : `强化预览：生命上限 +${curSt.hp} → +${nxtSt.hp} · 防御 +${curSt.def} → +${nxtSt.def}${affixBonusHint}`);

      forgeTargetPanel.className = 'forge-panel';
      forgeTargetPanel.style.borderColor = sm.border;
      forgeTargetPanel.innerHTML = `
        <div class="equip-detail-left">
          <div class="equip-slot-icon" style="border-color:${sm.border}">${getItemIconHtml(def.id)}</div>
          <div style="min-width:0;flex:1;">
            <div class="equip-slot-type">
              <span class="star-tag" style="background:${sm.bg};color:${sm.color}">${sm.label}</span>
              <span>${info.label}</span>
              <span style="color:#fde047;">强化 +${curEnh} / +${maxEnh}</span>
            </div>
            <div class="equip-slot-name" style="color:${sm.color}">${def.name}${curEnh > 0 ? ` +${curEnh}` : ''}</div>
            <div class="equip-slot-desc">${formatItemStatsText(def, curEnh)}</div>
            ${renderAffixPillsHTML(def, info.affixes, curEnh)}
            <div class="forge-stat-arrow">${previewDiff}</div>
          </div>
        </div>
        <div style="flex-shrink:0;">
          <button class="eq-act-btn enhance" id="btnDoForgeEnhance" style="padding:8px 14px;font-size:14.5px;" ${(isMax || !canAfford) ? 'disabled' : ''}>
            ${isMax ? '已 满 级' : (canAfford ? `淬炼强化 (-${cost} 铜币)` : `铜币不足 (${cost})`)}
          </button>
        </div>`;
      const doBtn = document.getElementById('btnDoForgeEnhance');
      if (doBtn) doBtn.addEventListener('click', () => enhanceTargetItem(forgeSelectedTarget));
    }

    // Stash selector inside Forge
    const stash = player.equipStash || [];
    forgeStashGrid.innerHTML = '';
    if (stash.length === 0) {
      forgeStashGrid.innerHTML = `<div style="grid-column:1/-1;padding:14px;color:rgba(231,222,203,0.45);font-size:13px;">行囊中暂无未装备兵甲</div>`;
    } else {
      stash.forEach(entry => {
        const def = getItemDef(entry.itemId), sm = STAR_META[def.star];
        const isSel = forgeSelectedTarget && forgeSelectedTarget.kind === 'stash' && forgeSelectedTarget.uid === entry.uid;
        const cell = document.createElement('div');
        cell.className = 'equip-stash-cell filled' + (isSel ? ' selected' : '');
        cell.style.borderColor = sm.border;
        cell.innerHTML = `
          <span class="equip-cell-star" style="color:${sm.color}">${sm.label}</span>
          ${entry.locked ? `<span class="equip-cell-lock">🔒</span>` : ''}
          ${(entry.enhance || 0) > 0 ? `<span class="equip-enh-badge">+${entry.enhance}</span>` : ''}
          <div style="width:42px;height:42px;">${getItemIconHtml(def.id)}</div>
          <span class="equip-cell-name" style="color:${sm.color}">${def.name}</span>`;
        cell.addEventListener('click', () => { forgeSelectedTarget = { kind: 'stash', uid: entry.uid }; SFX.sheathClick(); renderForgeModal(); });
        forgeStashGrid.appendChild(cell);
      });
    }
  }

  function equipStashEntry(uid) {
    if (!player) return;
    const idx = player.equipStash.findIndex(it => it.uid === uid);
    if (idx < 0) return;
    const entry = player.equipStash[idx];
    const def = getItemDef(entry.itemId);
    if (!def) return;
    if (def.slot === 'weapon' && def.classId !== player.classId) { SFX.block(); return; }
    if ((player.level || 1) < def.reqLv) { SFX.block(); return; }

    if (def.slot === 'weapon') {
      const prevWId = player.equippedWeaponId, prevWEnh = player.equippedWeaponEnhance || 0, prevWAff = player.equippedWeaponAffixes || null;
      const prevDef = getItemDef(prevWId);
      player.equippedWeaponId = def.id;
      player.equippedWeaponEnhance = entry.enhance || 0;
      player.equippedWeaponAffixes = def.star >= 5 ? (entry.affixes ? entry.affixes.map(a => ({ ...a })) : rollItemAffixes(def)) : null;
      player.equipStash.splice(idx, 1);
      if (prevDef) player.equipStash.splice(idx, 0, { uid: `eq_${++nextItemUid}`, itemId: prevDef.id, locked: prevDef.star >= 5, enhance: prevWEnh, affixes: prevWAff });
    } else {
      const prevAId = player.equippedArmorId, prevAEnh = player.equippedArmorEnhance || 0, prevAAff = player.equippedArmorAffixes || null;
      const prevDef = prevAId ? getItemDef(prevAId) : null;
      player.equippedArmorId = def.id;
      player.equippedArmorEnhance = entry.enhance || 0;
      player.equippedArmorAffixes = def.star >= 5 ? (entry.affixes ? entry.affixes.map(a => ({ ...a })) : rollItemAffixes(def)) : null;
      player.equipStash.splice(idx, 1);
      if (prevDef) player.equipStash.splice(idx, 0, { uid: `eq_${++nextItemUid}`, itemId: prevDef.id, locked: prevDef.star >= 5, enhance: prevAEnh, affixes: prevAAff });
    }
    selectedStashUid = null;
    recalcPlayerStats(player, true);
    persistActiveSlot();
    SFX.upgrade();
    refreshMapTopBar(); updateHUD();
    renderEquipmentModal();
  }

  function unequipArmorToStash() {
    if (!player || !player.equippedArmorId) return;
    if (player.equipStash.length >= MAX_STASH_SLOTS) { SFX.block(); return; }
    const aDef = getItemDef(player.equippedArmorId);
    const aEnh = player.equippedArmorEnhance || 0;
    const aAff = player.equippedArmorAffixes || null;
    player.equippedArmorId = null;
    player.equippedArmorEnhance = 0;
    player.equippedArmorAffixes = null;
    if (aDef) player.equipStash.push({ uid: `eq_${++nextItemUid}`, itemId: aDef.id, locked: aDef.star >= 5, enhance: aEnh, affixes: aAff });
    recalcPlayerStats(player, true);
    persistActiveSlot();
    SFX.sheathClick();
    refreshMapTopBar(); updateHUD();
    renderEquipmentModal();
  }

  function dropStashEntryToGround(uid) {
    if (!player || equipReturnState !== 'playing' || !dungeon) return;
    const idx = player.equipStash.findIndex(it => it.uid === uid);
    if (idx < 0) return;
    const entry = player.equipStash[idx];
    if (entry.locked) { SFX.block(); return; }
    const def = getItemDef(entry.itemId);
    if (!def) return;
    const enhLv = entry.enhance || 0;
    const affixes = entry.affixes ? entry.affixes.map(a => ({ ...a })) : null;
    player.equipStash.splice(idx, 1);
    selectedStashUid = null;
    const dx = player.x + Math.cos(player.aimAngle) * 34;
    const dy = player.y + Math.sin(player.aimAngle) * 34;
    const pos = clampDashToWalkable(player.x, player.y, dx, dy, 12);
    if(isCoopLive())offerItem({itemId:def.id,enhance:enhLv,affixes,x:pos.x,y:pos.y});
    else spawnGroundEquipDrop(pos.x,pos.y,def.id,1.4,enhLv,affixes);
    persistActiveSlot();
    SFX.sheathClick();
    showStatus(`丢弃 ${STAR_META[def.star].label} ${def.name}${enhLv > 0 ? ` +${enhLv}` : ''}`);
    renderEquipmentModal();
  }

  function renderEquipmentModal() {
    if (!player) return;
    const cls = CLASSES[player.classId];
    const stash = player.equipStash || [];
    equipHeroMeta.textContent = `${cls.name} · Lv.${player.level || 1} / ${MAX_PLAYER_LEVEL}`;
    equipCopperText.textContent = String(player.copper || 0);
    equipBagCount.textContent = `行囊 ${stash.length} / ${MAX_STASH_SLOTS}`;

    equipEquippedGrid.innerHTML = buildEquippedCardsHTML('equip');
    const btnEnhW = document.getElementById('btnEnhEquipWeapon');
    if (btnEnhW) btnEnhW.addEventListener('click', () => enhanceTargetItem({ kind: 'weapon' }));
    const btnEnhA = document.getElementById('btnEnhEquipArmor');
    if (btnEnhA) btnEnhA.addEventListener('click', () => enhanceTargetItem({ kind: 'armor' }));
    const btnUneq = document.getElementById('btnUnequipArmor');
    if (btnUneq) btnUneq.addEventListener('click', unequipArmorToStash);

    // Selected Item Detail Inspector (with direct Enhance button!)
    const selEntry = selectedStashUid ? stash.find(it => it.uid === selectedStashUid) : null;
    if (!selEntry) {
      equipDetailBox.className = 'equip-detail-box empty-hint';
      equipDetailBox.innerHTML = '点击行囊中任意兵甲查看属性、强化、穿戴、锁定或丢弃到地上';
    } else {
      const def = getItemDef(selEntry.itemId), sm = STAR_META[def.star];
      const enhLv = selEntry.enhance || 0, maxEnh = getMaxEnhanceLv(def.star);
      const enhCost = getEnhanceCost(def.star, enhLv);
      const canEnhance = enhLv < maxEnh && (player.copper || 0) >= enhCost;

      const classOk = def.slot === 'armor' || def.classId === player.classId;
      const lvOk = (player.level || 1) >= def.reqLv;
      const canEquip = classOk && lvOk;
      const equipLbl = !classOk ? '职业不符' : (!lvOk ? `需Lv.${def.reqLv}` : '装 备');
      const canDrop = equipReturnState === 'playing' && !!dungeon && !selEntry.locked;
      const roleTag = def.slot === 'armor' ? '全职业护甲' : (def.classId === 'warrior' ? '战士大剑' : def.classId==='lancer'?'惊鸿长枪':'刺客太刀');

      equipDetailBox.className = 'equip-detail-box';
      equipDetailBox.style.borderColor = sm.border;
      equipDetailBox.innerHTML = `
        <div class="equip-detail-left">
          <div class="equip-slot-icon" style="border-color:${sm.border}">${getItemIconHtml(def.id)}</div>
          <div style="min-width:0;flex:1;">
            <div class="equip-slot-type">
              <span class="star-tag" style="background:${sm.bg};color:${sm.color}">${sm.label}</span>
              <span>${roleTag}</span>
              <span style="color:#fde047;">+${enhLv}/${maxEnh}</span>
              <span style="color:${lvOk ? '#a7f3d0' : '#fca5a5'}">需Lv.${def.reqLv}</span>
              ${def.style ? `<span style="color:#fde68a;">【${def.style}】</span>` : ''}
            </div>
            <div class="equip-slot-name" style="color:${sm.color}">${def.name}${enhLv > 0 ? ` +${enhLv}` : ''}${selEntry.locked ? ' 🔒' : ''}</div>
            <div class="equip-slot-desc">${formatItemStatsText(def, enhLv)} · ${def.desc}</div>
            ${renderAffixPillsHTML(def, selEntry.affixes, enhLv)}

          </div>
        </div>
        <div class="equip-detail-actions">
          <button class="eq-act-btn primary" id="btnEqUse" ${canEquip ? '' : 'disabled'}>${equipLbl}</button>
          <button class="eq-act-btn enhance" id="btnEqEnhance" ${canEnhance ? '' : 'disabled'}>${enhLv >= maxEnh ? '已满强' : `强化 -${enhCost}`}</button>
          <button class="eq-act-btn" id="btnEqLock">${selEntry.locked ? '解锁' : '锁定'}</button>

          <button class="eq-act-btn drop" id="btnEqDrop" ${canDrop ? '' : 'disabled'} title="${equipReturnState !== 'playing' ? '仅地牢内可丢弃' : (selEntry.locked ? '已锁定不可丢弃' : '丢到地上供队友拾取')}">丢弃到地上</button>
        </div>`;
      document.getElementById('btnEqUse').addEventListener('click', () => equipStashEntry(selEntry.uid));
      document.getElementById('btnEqEnhance').addEventListener('click', () => enhanceTargetItem({ kind: 'stash', uid: selEntry.uid }));
      document.getElementById('btnEqLock').addEventListener('click', () => { selEntry.locked = !selEntry.locked; persistActiveSlot(); SFX.sheathClick(); renderEquipmentModal(); });

      document.getElementById('btnEqDrop').addEventListener('click', () => dropStashEntryToGround(selEntry.uid));
    }

    // 36-Slot Scrollable Stash Grid
    equipStashGrid.innerHTML = '';
    for (let i = 0; i < MAX_STASH_SLOTS; i++) {
      const entry = stash[i];
      const cell = document.createElement('div');
      if (entry) {
        const def = getItemDef(entry.itemId), sm = STAR_META[def.star];
        const unusable = (def.slot === 'weapon' && def.classId !== player.classId) || (player.level || 1) < def.reqLv;
        cell.className = 'equip-stash-cell filled' + (selectedStashUid === entry.uid ? ' selected' : '') + (unusable ? ' unusable' : '');
        cell.style.borderColor = sm.border;
        cell.innerHTML = `
          <span class="equip-cell-star" style="color:${sm.color}">${sm.label}</span>
          ${entry.locked ? `<span class="equip-cell-lock">🔒</span>` : ''}
          ${(entry.enhance || 0) > 0 ? `<span class="equip-enh-badge">+${entry.enhance}</span>` : ''}
          <div style="width:42px;height:42px;">${getItemIconHtml(def.id)}</div>
          <span class="equip-cell-name" style="color:${sm.color}">${def.name}</span>`;
        cell.addEventListener('click', () => {
          selectedStashUid = (selectedStashUid === entry.uid) ? null : entry.uid;
          SFX.sheathClick();
          renderEquipmentModal();
        });
      } else {
        cell.className = 'equip-stash-cell';
        cell.innerHTML = '<span>空</span>';
      }
      equipStashGrid.appendChild(cell);
    }
  }

  function renderCharStatsModal() {
    if (!player) return;
    const cls = CLASSES[player.classId];
    const wDef = getEquippedWeapon(player), aDef = getEquippedArmor(player);
    const defDRPct = player.defense > 0 ? Math.round((player.defense / (player.defense + 40)) * 100) : 0;
    const xpStr = (player.level || 1) >= MAX_PLAYER_LEVEL ? '已满级' : `${player.xp || 0} / ${getXpNeeded(player.level || 1)}`;
    const thornsPct = Math.min(60, Math.round((player.thornsPct || 0) * 100));
    charStatsHeader.innerHTML = `<span style="color:${cls.color}">${cls.name} · Lv.${player.level || 1}</span><span style="color:${STAR_META[wDef.star].color}">${STAR_META[wDef.star].label} ${wDef.name}</span>`;
    const items = [
      { c: '#f87171', k: '生命上限', v: `${Math.ceil(player.hp)} / ${player.maxHp}` },
      { c: '#fde047', k: '攻击伤害', v: `${Math.round(player.dmgBase * (player.dmgMult || 1))}` },
      { c: '#38bdf8', k: '防御减伤', v: `${player.defense}（减伤 ${defDRPct}%）` },
      { c: '#fb7185', k: '暴击率 / 暴击伤害', v: `${Math.round(player.critChance * 100)}% / ${Math.round((player.critMult || 1.5) * 100)}%` },
      { c: '#4ade80', k: '移动速度 / 攻击速度', v: `${Math.round(player.moveSpeed)} / ${Math.round((player.atkSpdMult || 1) * 100)}%` },
      { c: '#c084fc', k: '攻击距离 / 击退倍率', v: `${Math.round((player.reachMult || 1) * 100)}% / ${Math.round((player.knockbackMult || 1) * 100)}%` },
      { c: '#fb923c', k: '受击反伤', v: `${thornsPct}%（上限 60%）` },
      { c: '#fbbf24', k: '当前经验', v: xpStr },
      { c: aDef ? STAR_META[aDef.star].color : '#a8a29e', k: '穿戴护甲', v: aDef ? `${STAR_META[aDef.star].label} ${aDef.name}` : '未穿戴' },
      { c: '#fde68a', k: '铜币余额', v: `${player.copper || 0}` },
      { c: '#e2e8f0', k: '累计击杀', v: `${kills}` }
    ];
    charStatsGrid.innerHTML = items.map(it => `<div class="char-stat-item" style="border-left:3px solid ${it.c};padding-left:10px;"><div><div class="char-stat-k" style="color:${it.c}">${it.k}</div><div class="char-stat-v">${it.v}</div></div></div>`).join('');
  }

  function triggerGameOver() {
    el('btnRetryStage').hidden=isCoopLive();
    dismissTeamBag();
    state = 'gameover'; resetAllWeaponHolds(); syncClassControls();
    const mt = MOUNTAINS[currentMountainIdx];
    gameOverSub.textContent = `止步 ${mt.name} 第 ${currentFloor} 层`;
    gameOverStats.innerHTML = `<div class="stat-box"><div class="k">所在山峰</div><div class="v">${mt.name}</div></div><div class="stat-box"><div class="k">到达层数</div><div class="v">第 ${currentFloor} 层</div></div><div class="stat-box"><div class="k">累计斩敌</div><div class="v">${kills}</div></div>`;
    gameOverOverlay.classList.remove('hidden');
    deathMenu();
  }

  function hideAllOverlays() {
    dismissTeamBag();
    if(panelMode)closePane();
    [startOverlay, saveOverlay, classOverlay, mapOverlay, tutorialOverlay, changelogOverlay, settingsOverlay, equipOverlay, equipUpgradeOverlay, charStatsOverlay, pauseOverlay, gameOverOverlay, coopOverlay].forEach(el => { if (el) el.classList.add('hidden'); });
  }
  function openClassSelect() { hideAllOverlays(); state = 'class'; classOverlay.classList.remove('hidden'); }
  function syncSettingsUI() {
    document.querySelectorAll('.seg-group[data-setting]').forEach(grp => { const k = grp.dataset.setting; grp.querySelectorAll('.seg-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.val === settings[k])); });
    const sBtn = document.getElementById('settingBtnSize'), sVal = document.getElementById('settingBtnSizeVal');
    if (sBtn && typeof control !== 'undefined') {
      sBtn.value = String(control.size || 1.12);
      if (sVal) sVal.textContent = Math.round((control.size || 1.12) * 100) + '%';
    }
  }
  function syncHUDToggles() { btnSpeed.textContent = `${gameSpeed}x`; btnSpeed.classList.toggle('speed-fast', gameSpeed > 1); btnMute.classList.toggle('active', !muted);  }

  // --- Navigation & Button Bindings ---
  document.getElementById('btnLockLandscape').addEventListener('click', async () => {
    try { if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen(); if (screen.orientation && screen.orientation.lock) await screen.orientation.lock('landscape'); } catch (_) {}
    rotatePrompt.classList.add('dismissed');
  });
  document.getElementById('btnDismissRotate').addEventListener('click', () => rotatePrompt.classList.add('dismissed'));
  document.getElementById('btnPlaySaves').addEventListener('click',enterScroll);
  document.getElementById('btnBackFromSaves').addEventListener('click', () => {
    hideAllOverlays(); state='start';startOverlay.classList.remove('hidden');
  });
  document.getElementById('btnBackFromClass').addEventListener('click', () => { openSaveSelect(saveSelectPurpose); });
  document.getElementById('btnMapToSaves').onclick=()=>{if(!rally&&atHome())returnHome()};
  document.getElementById('btnMapEquip').addEventListener('click', () => { if (state !== 'map') return; initAudio(); openEquipModal('map'); });
  document.getElementById('btnMapForge').addEventListener('click', () => { if (state !== 'map') return; initAudio(); openForgeModal(); });

  document.getElementById('btnCloseForge').addEventListener('click', closeForgeModal);
  document.getElementById('btnMapSettings').addEventListener('click', () => { settingsReturnState = 'map'; settingsOverlay.classList.remove('hidden'); });
  document.getElementById('btnTutorial').addEventListener('click', () => { initAudio(); tutorialOverlay.classList.remove('hidden'); });
  document.getElementById('btnCloseTutorial').addEventListener('click', () => tutorialOverlay.classList.add('hidden'));
  const btnChangelog = document.getElementById('btnChangelog');
  if (btnChangelog) btnChangelog.addEventListener('click', () => { initAudio(); changelogOverlay.classList.remove('hidden'); });
  const btnCloseChangelog = document.getElementById('btnCloseChangelog');
  if (btnCloseChangelog) btnCloseChangelog.addEventListener('click', () => changelogOverlay.classList.add('hidden'));
  document.getElementById('btnSettings').addEventListener('click', () => { settingsReturnState = 'start'; settingsOverlay.classList.remove('hidden'); });
  document.getElementById('btnPauseSettings').addEventListener('click', () => { settingsReturnState = 'pause'; settingsOverlay.classList.remove('hidden'); });
  document.getElementById('btnCloseSettings').addEventListener('click', () => { settingsOverlay.classList.add('hidden'); state = settingsReturnState; });

  document.querySelectorAll('.seg-group[data-setting]').forEach(group=>{
    group.querySelectorAll('.seg-btn').forEach(btn=>btn.addEventListener('click',()=>{
      const key=group.dataset.setting;
      settings[key]=btn.dataset.val;
      muted=settings.sound==='off';
      if(key==='music'||key==='musicVolume')syncMusic();
      saveStorage(SETTINGS_KEY,settings);
      syncSettingsUI();syncHUDToggles();layoutJoysticks();
    }));
  });

  btnInteract.addEventListener('click', triggerInteract);
  btnLeaveStage.addEventListener('click', leaveStageToMap);

  document.getElementById('btnEquip').addEventListener('click', () => { if (state !== 'playing') return; initAudio(); openEquipModal('playing'); });
  document.getElementById('btnCloseEquip').addEventListener('click', closeEquipModal);

  document.getElementById('btnStats').addEventListener('click', () => { if (state !== 'playing') return; state = 'char_stats'; renderCharStatsModal(); charStatsOverlay.classList.remove('hidden'); });
  document.getElementById('btnCloseCharStats').addEventListener('click', () => { charStatsOverlay.classList.add('hidden'); state = 'playing'; lastTime = performance.now(); });
  btnPotion.addEventListener('click', useBloodPotion);
  btnSpeed.addEventListener('click', () => { speedIndex = (speedIndex + 1) % SPEED_STEPS.length; gameSpeed = SPEED_STEPS[speedIndex]; syncHUDToggles(); });
  btnMute.addEventListener('click', () => { muted = !muted; settings.sound = muted ? 'off' : 'on'; saveStorage(SETTINGS_KEY, settings); syncSettingsUI(); syncHUDToggles(); });
  function showPause() {
    el('btnExitToMap').textContent=atHome()?'保存并返回主菜单':isCoopLive()?'全队返回别院':'返回别院';
    document.getElementById('btnResume').textContent=!atHome()&&isCoopLive()?'全队继续探索':'继续探索';
    state = 'pause'; resetAllWeaponHolds(); syncClassControls();
    const mt = MOUNTAINS[currentMountainIdx];
    pauseStats.innerHTML = `<div class="stat-box"><div class="k">山峰</div><div class="v">${mt.name}</div></div><div class="stat-box"><div class="k">层数</div><div class="v">第 ${currentFloor} 层</div></div><div class="stat-box"><div class="k">斩敌</div><div class="v">${kills}</div></div>`;
    if(atHome())pauseStats.textContent='听风别院 · '+CLASSES[player.classId].name+'　铜币 '+player.copper;
    pauseOverlay.classList.remove('hidden');
  }
  function closePauseModal() {
    if(!atHome()&&isCoopLive()){stageCommand('resume');return}
    if (state !== 'pause') return;
    pauseOverlay.classList.add('hidden'); state = 'playing'; syncClassControls(); lastTime = performance.now();
  }
  document.getElementById('btnPause').addEventListener('click', openPauseModal);
  document.getElementById('btnResume').addEventListener('click', closePauseModal);
  btnStealth.addEventListener('click', () => { initAudio(); toggleStealth(); });
  document.getElementById('btnExitToMap').addEventListener('click', () => {
    if(atHome())return leaveHome();
    stageCommand('map');
  });
  document.getElementById('btnRetryStage').addEventListener('click', () => { gameOverOverlay.classList.add('hidden'); enterMountainStage(currentMountainIdx); });
  document.getElementById('btnGameOverMap').addEventListener('click', () => {
    stageCommand('map');
  });

  function pointInPoly(px, py, pts) {
    let inside = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const xi = pts[i][0], yi = pts[i][1], xj = pts[j][0], yj = pts[j][1];
      if (((yi > py) !== (yj > py)) && (px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-9) + xi)) inside = !inside;
    }
    return inside;
  }
  function hitTestMountainRegion(x, y) {
    for (const hb of mountainHitboxes) {
      if (hb.pts && hb.pts.length >= 3 && pointInPoly(x, y, hb.pts)) return hb.id;
      if (hb.plaque && x >= hb.plaque.x && x <= hb.plaque.x + hb.plaque.w && y >= hb.plaque.y && y <= hb.plaque.y + hb.plaque.h) return hb.id;
    }
    return -1;
  }
  worldMapCanvas.addEventListener('mousemove', (e) => {
    if (state !== 'map') return;
    const rect = worldMapCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left, y = e.clientY - rect.top;
    mapParallaxX = (x / Math.max(1, viewW) - 0.5) * 2;
    mapParallaxY = (y / Math.max(1, viewH) - 0.5) * 2;
    mapHoverId = hitTestMountainRegion(x, y);
    worldMapCanvas.style.cursor = mapHoverId >= 0 ? 'pointer' : 'default';
  });
  worldMapCanvas.addEventListener('click', (e) => {
    if (state !== 'map') return; initAudio();
    const rect = worldMapCanvas.getBoundingClientRect(), x = e.clientX - rect.left, y = e.clientY - rect.top;
    const hitId = hitTestMountainRegion(x, y);
    if (hitId >= 0) { enterMountainStage(hitId); return; }
  });

  // --- Touch & Pointer Controls ---
  canvas.addEventListener('touchstart', (e) => {
    mouse.active = false;
    if (state !== 'playing') return; initAudio();
    for (const t of e.changedTouches) {
      if (t.clientX < viewW * 0.52 && joyMove.id === null) {
        joyMove.id = t.identifier; joyMove.active = true; joyMove.baseX = t.clientX; joyMove.baseY = t.clientY; joyMove.knobX = t.clientX; joyMove.knobY = t.clientY; joyMove.vx = 0; joyMove.vy = 0;
      }
    }
  }, { passive: true });
  canvas.addEventListener('touchmove', (e) => {
    if (state !== 'playing') return;
    for (const t of e.changedTouches) {
      if (t.identifier === joyMove.id) {
        const dx = t.clientX - joyMove.baseX, dy = t.clientY - joyMove.baseY, d = Math.hypot(dx, dy) || 1, c = Math.min(joyMove.radius, d);
        joyMove.knobX = joyMove.baseX + (dx / d) * c; joyMove.knobY = joyMove.baseY + (dy / d) * c;
        joyMove.vx = (dx / d) * (c / joyMove.radius); joyMove.vy = (dy / d) * (c / joyMove.radius);
      }
    }
  }, { passive: true });
  function endMoveTouch(e) { for (const t of e.changedTouches) if (t.identifier === joyMove.id) { joyMove.id = null; joyMove.active = false; joyMove.vx = 0; joyMove.vy = 0; layoutJoysticks(); } }
  canvas.addEventListener('touchend', endMoveTouch, { passive: true });
  canvas.addEventListener('touchcancel', endMoveTouch, { passive: true });

  btnAssassinAtk.addEventListener('pointerdown', (e) => { e.preventDefault(); btnAssassinAtk.setPointerCapture(e.pointerId); assassinAtkDrag.pointerId = e.pointerId; assassinAtkDrag.originX = e.clientX; assassinAtkDrag.originY = e.clientY; assassinAtkDrag.active = true; startAssassinPress(); });
  btnAssassinAtk.addEventListener('pointermove', (e) => { if (e.pointerId !== assassinAtkDrag.pointerId || !assassinAtkDrag.active || !player) return; const dx = e.clientX - assassinAtkDrag.originX, dy = e.clientY - assassinAtkDrag.originY; if (Math.hypot(dx, dy) > 12) { player.aimAngle = dragAngle(dx,dy); const c = Math.min(26, Math.hypot(dx, dy)); btnAssassinAtk.style.transform = `translate(${Math.cos(player.aimAngle) * c}px, ${Math.sin(player.aimAngle) * c}px)`; } });
  function endAssassinPtr(e) { if (e.pointerId !== assassinAtkDrag.pointerId) return; assassinAtkDrag.pointerId = null; assassinAtkDrag.active = false; btnAssassinAtk.style.transform = ''; releaseAssassinPress(); }
  btnAssassinAtk.addEventListener('pointerup', endAssassinPtr); btnAssassinAtk.addEventListener('pointercancel', endAssassinPtr);

  btnWarriorAtk.addEventListener('pointerdown', (e) => { e.preventDefault(); btnWarriorAtk.setPointerCapture(e.pointerId); warriorAtkDrag.pointerId = e.pointerId; warriorAtkDrag.originX = e.clientX; warriorAtkDrag.originY = e.clientY; warriorAtkDrag.active = true; startWarriorAtkPress(); });
  btnWarriorAtk.addEventListener('pointermove', (e) => { if (e.pointerId !== warriorAtkDrag.pointerId || !warriorAtkDrag.active || !player) return; const dx = e.clientX - warriorAtkDrag.originX, dy = e.clientY - warriorAtkDrag.originY; if (Math.hypot(dx, dy) > 12) { if(player.classId==='lancer')player.kit.manualAim=true;player.aimAngle = dragAngle(dx,dy); const c = Math.min(26, Math.hypot(dx, dy)); btnWarriorAtk.style.transform = `translate(${Math.cos(player.aimAngle) * c}px, ${Math.sin(player.aimAngle) * c}px)`; } });
  function endWarriorAtkPtr(e) { if (e.pointerId !== warriorAtkDrag.pointerId) return; warriorAtkDrag.pointerId = null; warriorAtkDrag.active = false; btnWarriorAtk.style.transform = '';
    if(e.type==='pointercancel'&&player?.classId==='lancer'){player.kit.gather=null;player.kit.manualAim=false;return}
    releaseWarriorAtkPress(); }
  btnWarriorAtk.addEventListener('pointerup', endWarriorAtkPtr); btnWarriorAtk.addEventListener('pointercancel', endWarriorAtkPtr);

  btnWarriorDef.addEventListener('pointerdown', (e) => { e.preventDefault(); btnWarriorDef.setPointerCapture(e.pointerId); warriorDefDrag.pointerId = e.pointerId; warriorDefDrag.originX = e.clientX; warriorDefDrag.originY = e.clientY; warriorDefDrag.active = true; btnWarriorDef.classList.add('dragging'); startWarriorDefPress(); });
  btnWarriorDef.addEventListener('pointermove', (e) => { if (e.pointerId !== warriorDefDrag.pointerId || !warriorDefDrag.active || !player) return; const dx = e.clientX - warriorDefDrag.originX, dy = e.clientY - warriorDefDrag.originY; if (Math.hypot(dx, dy) > 10) { player.aimAngle = dragAngle(dx,dy); const c = Math.min(28, Math.hypot(dx, dy)); btnWarriorDef.style.transform = `translate(${Math.cos(player.aimAngle) * c}px, ${Math.sin(player.aimAngle) * c}px)`; } });
  function endWarriorDefPtr(e) { if (e.pointerId !== warriorDefDrag.pointerId) return; releaseWarriorDefPress(); }
  btnWarriorDef.addEventListener('pointerup', endWarriorDefPtr); btnWarriorDef.addEventListener('pointercancel', endWarriorDefPtr);

  // --- PC Raw Mouse Aiming, Left-Click Attack/Charge, Right-Click Defense & Shift Stealth ---
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
    mouse.active = true;
  });
  canvas.addEventListener('mousedown', (e) => {
    if (state !== 'playing' || !player) return;
    initAudio();
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left; mouse.y = e.clientY - rect.top; mouse.active = true;
    const {x:worldMx,y:worldMy}=cursorInWorld();
    player.aimAngle = Math.atan2(worldMy - player.y, worldMx - player.x);

    if (e.button === 0) {
      mouse.leftDown = true;
      if (stealthTarget) { startStealthAssassination(stealthTarget); return; }
      if (player.classId !== 'assassin') startWarriorAtkPress();
      else startAssassinPress();
    } else if (e.button === 2) {
      mouse.rightDown = true;
      if (player.classId !== 'assassin') startWarriorDefPress();
      else toggleStealth();
    }
  });
  window.addEventListener('mouseup', (e) => {
    if (e.button === 0 && mouse.leftDown) {
      mouse.leftDown = false;
      if (state === 'playing' && player) {
        if (player.classId !== 'assassin') releaseWarriorAtkPress();
        else releaseAssassinPress();
      }
    } else if (e.button === 2 && mouse.rightDown) {
      mouse.rightDown = false;
      if (state === 'playing' && player && player.classId !== 'assassin') releaseWarriorDefPress();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (panelMode === 'binds') return;
    if(teamBag)return;
    if (e.repeat) return; keys[e.code] = true;
    const isPauseKey = isBind(e.code, 'pause') || e.code === 'Escape';
    if (isPauseKey) {
      if(state==='map'&&atHome()&&!panelMode&&!rally&&settingsOverlay.classList.contains('hidden'))return returnHome();
      if (changelogOverlay && !changelogOverlay.classList.contains('hidden')) { changelogOverlay.classList.add('hidden'); return; }

      if (state === 'playing') { openPauseModal(); return; }
      if (state === 'pause') { closePauseModal(); return; }
      if (state === 'equip') { closeEquipModal(); return; }
      if (state === 'forge') { closeForgeModal(); return; }
      if (state === 'coop_lobby') { btnCoopBack.click(); return; }
      if (state === 'char_stats') { charStatsOverlay.classList.add('hidden'); state = 'playing'; lastTime = performance.now(); return; }
    }
    if (isBind(e.code, 'bag') && player) {
      if (state === 'playing' || state === 'map') { openEquipModal(state); return; }
      if (state === 'equip') { closeEquipModal(); return; }
    }
    if (state !== 'playing' || !player) return;
    if (isBind(e.code, 'potion')) useBloodPotion();
    if (isBind(e.code, 'stealth')) toggleStealth();
    if (isBind(e.code, 'interact')) triggerInteract();
    if (isBind(e.code, 'attack')) {
      if (stealthTarget) { startStealthAssassination(stealthTarget); return; }
      if (player.classId !== 'assassin') startWarriorAtkPress(); else startAssassinPress();
    }
    if (isBind(e.code, 'guard') && player.classId !== 'assassin') startWarriorDefPress();
  });
  window.addEventListener('keyup', (e) => {
    keys[e.code] = false; if (panelMode === 'binds' || state !== 'playing' || !player) return;
    if (isBind(e.code, 'attack')) { if (player.classId !== 'assassin') releaseWarriorAtkPress(); else releaseAssassinPress(); }
    if (isBind(e.code, 'guard') && player.classId !== 'assassin') releaseWarriorDefPress();
  });

  // --- Co-op P2P Lobby (Save-Slot First + World Map Selection) ---
  const coopSaveGlyph = document.getElementById('coopSaveGlyph');
  const coopSaveTitle = document.getElementById('coopSaveTitle');
  const coopSaveMeta = document.getElementById('coopSaveMeta');

  const btnCoopDisconnect = document.getElementById('btnCoopDisconnect');
  const btnCoopBack = document.getElementById('btnCoopBack');
  const coopRoomCodeEl = document.getElementById('coopRoomCode'), btnCoopCreate = document.getElementById('btnCoopCreate');
  const btnCoopCopy=document.getElementById('btnCoopCopy');
  const coopJoinInput = document.getElementById('coopJoinInput'), btnCoopJoin = document.getElementById('btnCoopJoin'), coopStatusText = document.getElementById('coopStatusText');

  const coopLastSeen = new Map(), coopConnStart = new Map();

  function notifyCoopLeave() {
    try {
      const msg = { type: 'coop_leave', fromId: coop.myId };
      if (coop.role === 'host') {
        for (const c of coop.conns.values()) if (c && c.open) c.send(msg);
      } else if (coop.hostConn && coop.hostConn.open) {
        coop.hostConn.send(msg);
      }
    } catch (_) {}
  }
  window.addEventListener('pagehide', notifyCoopLeave);
  window.addEventListener('beforeunload', notifyCoopLeave);

  function dropCoopPeer(pid, silent = false) {
    const conn = coop.conns.get(pid);
    if (!conn && !allies.has(pid)) return;
    coop.conns.delete(pid);
    allies.delete(pid);
    coopLastSeen.delete(pid);
    coopConnStart.delete(pid);
    try { conn?.close(); } catch (_) {}
    if (rally) {
      rally.votes.delete(pid);
      if (coop.conns.size === 0) {
        clearRally();
      } else {
        rally.size = 1 + coop.conns.size;
        rally.count = 1 + rally.votes.size;
        showRally();
        coopSend({ type: 'yard_count', token: rally.token, count: rally.count });
        if (rally.votes.size >= coop.conns.size) enterMountainStage(rally.idx, null, true);
      }
    }
    if (!silent) showBanner(`队友 ${pid} 已离开联机`, 1.8);
    if (coop.conns.size === 0) {
      coop.connected = false; coop.active = false;
      coopStatusText.textContent = coop.roomCode ? `房间 ${coop.roomCode} 等待队友加入（1/4）` : '支持最多 4 人联机同游，可重复职业';
    } else {
      broadcastHostRoster();
    }
    refreshMapTopBar();
  }

  function pruneStaleCoopPeers() {
    if (coop.role !== 'host' || coop.conns.size === 0) return;
    const now = Date.now();
    for (const [pid, conn] of Array.from(coop.conns.entries())) {
      const pc = conn?.peerConnection;
      const ice = pc?.iceConnectionState;
      const st = pc?.connectionState;
      const started = coopConnStart.get(pid) || 0;
      const seen = coopLastSeen.get(pid) || started;
      const deadIce = ice === 'failed' || ice === 'closed' || st === 'failed' || st === 'closed';
      const staleOpen = conn?.open && (now - seen > 6500);
      const stalePending = !conn?.open && (now - started > 4500);
      if (!conn || deadIce || staleOpen || stalePending) dropCoopPeer(pid);
    }
  }

  setInterval(() => {
    if (coop.role === 'host') {
      pruneStaleCoopPeers();
      if (coop.conns.size > 0) coopSend({ type: 'coop_ping', fromId: 'P1' });
    } else if (coop.role === 'guest' && coop.hostConn && coop.hostConn.open) {
      try { coop.hostConn.send({ type: 'coop_ping', fromId: coop.myId }); } catch (_) {}
    }
  }, 2000);

  function teardownCoop() {
    notifyCoopLeave();
    clearRally();coop.roomCode='';
    const links=[...coop.conns.values(),coop.hostConn];coop.conns.clear();coop.hostConn=null;
    coopLastSeen.clear(); coopConnStart.clear();
    for(const c of links)try{c?.close()}catch(_){}
    if (coop.peer) { try { coop.peer.destroy(); } catch (_) {} coop.peer = null; }
    coop.active = false; coop.connected = false; coop.role = null; coop.myId = 'P1'; coop.roster = [];
    allies.clear();
    if (btnCoopDisconnect) btnCoopDisconnect.classList.add('hidden');
    refreshMapTopBar();
  }

  function buildCoopRosterText() {
    const cnt = getCoopPlayerCount();
    const parts = [];
    if (player) {
      const c = CLASSES[player.classId] || CLASSES.warrior;
      parts.push(`${coop.myId}(我·${c.name}Lv.${player.level || 1})`);
    }
    for (const [pid, a] of allies.entries()) {
      const c = CLASSES[a.classId] || CLASSES.warrior;
      parts.push(`${pid}(${c.name}Lv.${a.level || 1})`);
    }
    return `当前 ${cnt}/${COOP_MAX_PLAYERS} 人：${parts.join(' · ')}`;
  }

  function broadcastHostRoster() {
    if (coop.role !== 'host' || !player) return;
    const roster = [{ id: 'P1', classId: player.classId, level: player.level || 1, weaponId: player.equippedWeaponId }];
    for (const [pid, a] of allies.entries()) {
      roster.push({ id: pid, classId: a.classId || 'warrior', level: a.level || 1, weaponId: a.weaponId || null });
    }
    coop.roster = roster;
    coopSend({ type: 'roster_update', roster, diff: coop.diff });
    coopStatusText.textContent = `${buildCoopRosterText()} · 返回别院即可同游`;
    refreshMapTopBar();
  }

  function resetCoopLobbyUI() {
    const open=!!coop.peer,host=open&&coop.role==='host';
    coopRoomCodeEl.textContent=host?coop.roomCode:'----';
    coopRoomCodeEl.classList.toggle('hidden',!host);btnCoopCopy.classList.toggle('hidden',!host);
    btnCoopDisconnect.classList.toggle('hidden',!open);
    btnCoopCreate.disabled=btnCoopJoin.disabled=open;
    coopStatusText.textContent=open?buildCoopRosterText():'支持最多 4 人联机同游，可重复职业';
  }

  function renderCoopSaveSummary() {
    if (!player) return;
    const cls = CLASSES[player.classId] || CLASSES.warrior;
    const wDef = getEquippedWeapon(player), aDef = getEquippedArmor(player);
    coop.myClassId = cls.id;
    coopSaveGlyph.textContent = cls.char;
    coopSaveGlyph.style.color = cls.color;
    coopSaveTitle.textContent = `档位 ${activeSlotIdx + 1} · ${cls.name} · Lv.${player.level || 1}`;
    const armorTxt = aDef ? ` · ${STAR_META[aDef.star].label}${aDef.name}` : '';
    coopSaveMeta.textContent = `${STAR_META[wDef.star].label}${wDef.name}${armorTxt} · 铜币 ${player.copper || 0}`;
  }

  function openCoopLobbyForSlot(){
    if(!atHome())return;
    coopReturnState='yard';coop.diff='normal';
    resetCoopLobbyUI();renderCoopSaveSummary();
    btnCoopBack.textContent='返回别院';hideAllOverlays();state='coop_lobby';syncClassControls();
    coopOverlay.classList.remove('hidden');
  }

  function sendCoopHello(targetPeerId = null) {
    if (!player) return;
    const payload = { type: 'hello', fromId: coop.myId, classId: player.classId, level: player.level || 1, weaponId: player.equippedWeaponId };
    if (targetPeerId) coopSendTo(targetPeerId, payload);
    else coopSend(payload);
  }

  btnCoopDisconnect.onclick=()=>{teardownCoop();enterYard(saveSlots[activeSlotIdx])};
  btnCoopBack.onclick=()=>{
    if(coop.role==='guest'&&!coop.connected)teardownCoop();
    returnHome();
  };
  function handleCoopDataMessage(msg, senderPeerId = null) {
    if (senderPeerId) coopLastSeen.set(senderPeerId, Date.now());
    if (msg?.type === 'coop_ping') return;
    if (msg?.type === 'coop_leave') {
      if (coop.role === 'host' && senderPeerId) dropCoopPeer(senderPeerId);
      else if (coop.role === 'guest') {
        teardownCoop();
        if (state === 'coop_lobby') { resetCoopLobbyUI(); coopStatusText.textContent = '房主已关闭房间'; return; }
        if (dungeon && !atHome()) stageCommand('map', true);
        showBanner('房主已离开联机，返回自己的别院', 2);
      }
      return;
    }
    if(yardMessage(msg,senderPeerId))return;
    if(atHome()&&['ally_hit','enemy_killed','art_status','team_wipe','paid_return','sync_floor','entrance','supply_drop','supply_hit'].includes(msg?.type))return;
    if(msg?.type==='p_state'&&!!msg.yard!==atHome())return;
    if(msg?.type==='away'){teardownCoop();resetCoopLobbyUI();coopStatusText.textContent='队伍正在出征，请稍后加入';return}
    if(msg?.trip!=null&&msg.type!=='sync_floor'&&msg.trip!==dungeon?.trip)return;
    if(!dungeon&&['enemy_killed','ally_hit','p_state','p_vfx','paid_return','team_wipe'].includes(msg?.type))return;
    if(partyMessage(msg,senderPeerId))return;
    if(receiveArt(msg,senderPeerId))return;
    if (!msg || !msg.type) return;
    if(msg.type==='entrance'&&isCoopGuest()&&dungeon?.rooms[msg.roomId]){
      startBossIntro(dungeon.rooms[msg.roomId],msg.kind,msg);return;
    }
    if(msg.type==='lord_strike'&&isCoopGuest()&&dungeon&&msg.trip===dungeon.trip){
      const e=enemies.find(u=>u.uid===msg.uid);
      if(e&&major(e)&&Object.hasOwn(lordStrokes,msg.hit?.move)){
        applyStroke(e,msg.hit,dungeon.rooms[e.roomId]);
      }
      return;
    }
    if(msg.type==='court_hit'&&isCoopGuest()&&dungeon){
      const e=enemies.find(u=>u.uid===msg.uid);
      if(e&&msg.w?.zones)courtImpact(e,msg.w,dungeon.rooms[e.roomId]);
      return;
    }
    if(msg.type==='supply_hit'&&isCoopHost()&&dungeon){
      smashBox(dungeon.rooms[msg.room],msg.id);return;
    }
    if(msg.type==='supply_drop'&&isCoopGuest()&&dungeon){
      const r=dungeon.rooms[msg.room];
      if(r)scatterBox(r,r.obstacles.find(o=>o.kind==='supply'&&o.id===msg.id),msg.coins,msg.potion);
      return;
    }
    if (msg.type === 'room_full') {
      teardownCoop();resetCoopLobbyUI();
      coopStatusText.textContent = '该房间已满（4/4 人），无法加入';
      return;
    }
    if (msg.type === 'welcome' && coop.role === 'guest') {
      coop.myId = msg.yourId || 'P2';
      enterYard(saveSlots[activeSlotIdx]);
      coop.diff = msg.diff || coop.diff;
      sendCoopHello();
      return;
    }
    if (msg.type === 'roster_update' && coop.role === 'guest' && Array.isArray(msg.roster)) {
      const keepIds = new Set();
      for (const m of msg.roster) {
        if (m.id === coop.myId) continue;
        keepIds.add(m.id);
        const ex = allies.get(m.id) || { x: 0, y: 0, tx: 0, ty: 0, hp: 100, maxHp: 100, aimAngle: 0, downed: false };
        ex.classId = m.classId; ex.level = m.level || 1; ex.weaponId = m.weaponId;
        allies.set(m.id, ex);
      }
      for (const pid of Array.from(allies.keys())) { if (!keepIds.has(pid)) allies.delete(pid); }
      coopStatusText.textContent = `已加入房间 ${coop.roomCode} · ${buildCoopRosterText()}`;
      refreshMapTopBar();
      return;
    }
    if (msg.type === 'hello') {
      const pid = senderPeerId || msg.fromId || 'P2';
      const ex = allies.get(pid) || { x: 0, y: 0, tx: 0, ty: 0, hp: 100, maxHp: 100, aimAngle: 0, downed: false };
      ex.classId = msg.classId || 'warrior'; ex.level = msg.level || 1; ex.weaponId = msg.weaponId;
      allies.set(pid, ex);
      if (coop.role === 'host') {

        broadcastHostRoster();
      } else {
        coopStatusText.textContent = `已连接房间 ${coop.roomCode} · ${buildCoopRosterText()}`;
      }

    } else if (msg.type === 'start_dungeon') {
      if(!isCoopGuest()||!atHome()||!msg.payload)return;
      if (!player && activeSlotIdx >= 0 && saveSlots[activeSlotIdx]) hydratePlayerFromSlot(saveSlots[activeSlotIdx]);
      if (!player) player = createPlayer(coop.myClassId);
      enterMountainStage(msg.mountainIdx || 0, msg.payload || null);
    } else if (msg.type === 'sync_floor' && msg.payload) {
      advanceToNextFloor(msg.payload);
    } else if (msg.type === 'req_stairs' && isCoopHost() && dungeon) {
      const bossRm = dungeon.rooms.find(r => r.type === 'boss' && r.stairsOpen);
      if (bossRm) advanceToNextFloor();
    } else if (msg.type === 'p_state') {
      const pid = senderPeerId || msg.fromId || 'P2';
      if (pid === coop.myId) return;
      let a = allies.get(pid);
      if (!a) { a = { x: msg.x, y: msg.y, tx: msg.x, ty: msg.y }; allies.set(pid, a); }
      a.tx = msg.x; a.ty = msg.y;
      if (Math.hypot(a.x - msg.x, a.y - msg.y) > 260) { a.x = msg.x; a.y = msg.y; }
      a.aimAngle = msg.aimAngle || 0;
      a.faceDir = msg.faceDir===-1||msg.faceDir===1 ? msg.faceDir : null;
      a.hp = msg.hp; a.maxHp = msg.maxHp; a.shieldHp = msg.shieldHp || 0;
      a.classId = msg.classId || a.classId || 'warrior';
      a.level = msg.level || 1; a.weaponId = msg.weaponId || a.weaponId;
      a.isStealth = !!msg.isStealth; a.isBlocking = !!msg.isBlocking; a.isSheathed = !!msg.isSheathed;
      a.isWarriorCharging=!!msg.isWarriorCharging; a.warriorChargeTime=msg.warriorChargeTime||0;
a.fort=msg.fort;a.shroud=msg.shroud;a.decoy=msg.decoy;
      a.spear=msg.spear;
      a.warriorSpinTimer = msg.warriorSpinTimer || 0; a.weaponSwingAnim = msg.weaponSwingAnim || 0;
      a.downed = !!msg.downed; a.revivingAlly = !!msg.revivingAlly; a.reviveTargetId = msg.reviveTargetId || null; a.reviveProg = msg.reviveProg || 0;
      a.roomId = msg.roomId || 0; a.curActualSpeed = msg.curActualSpeed || 0;
a.isQinggong=msg.isQinggong;a.loud=msg.loud;
      // Host relays this guest's state to all other guests!
      if (coop.role === 'host' && senderPeerId) {
        coopSend({ ...msg, fromId: pid }, senderPeerId);
      }
      if (isAllPlayersDowned() && state === 'playing') {
        if (coop.role === 'host') coopSend({ type: 'team_wipe' });
        triggerGameOver();
      }
    } else if (msg.type === 'p_vfx' && dungeon) {
      if (msg.fromId !== coop.myId) {
        if (msg.kind === 'weaponArtVfx') {
          vfx.push({ type: 'weaponArtVfx', fromId:msg.fromId, weaponId: msg.weaponId || 'gs_1_xuantie', action: msg.action || 'basic', x: msg.x, y: msg.y, angle: msg.angle || 0, half:msg.half,size: msg.size || 90, flipY: !!msg.flipY, len: msg.len || 0, hitW: msg.hitW || 0, life: msg.life || 0.24, maxLife: msg.life || 0.24 });
          const ally=allies.get(msg.fromId);
          if(ally)ally.activeCut=vfx[vfx.length-1];
        } else {
          vfx.push({ type: msg.kind || 'slash', variant: msg.variant || 0, swingDir: msg.swingDir || 1, x: msg.x, y: msg.y, angle: msg.angle || 0, radius: msg.radius || 60, arc: msg.arc || 1.8, len: msg.len || 100, color: msg.color || '#38bdf8', color2: msg.color2 || '#be185d', life: msg.life || 0.24, maxLife: msg.life || 0.24 });
        }
      }
      if (coop.role === 'host' && senderPeerId) coopSend(msg, senderPeerId);
    } else if (msg.type === 'world_sync') {
      applyWorldSyncFromHost(msg);
    } else if (msg.type === 'enemy_atk' && isCoopGuest() && dungeon && player) {
      if (msg.kind === 'bossSlam') {
        SFX.thunder(); addShake(8);
        vfx.push({ type: 'ring', x: msg.x, y: msg.y, r: 16, maxR: msg.range, color: msg.color || '#f43f5e', life: 0.40, maxLife: 0.40, lineW: 5 });
        vfx.push({ type: 'innerPulse', x: msg.x, y: msg.y, radius: msg.range, color: msg.color || '#f43f5e', life: 0.32, maxLife: 0.32 });
        if (!player.downed && Math.hypot(player.x - msg.x, player.y - msg.y) <= msg.range + player.r) {
          hurtPlayer(msg.dmg, msg.x, msg.y, null, `${msg.uid}_slam`);
        }
      } else {
        const isShield = msg.kind === 'shieldBash';
        SFX.heavySwing();
        vfx.push({ type: 'slash', x: msg.x, y: msg.y, angle: msg.angle, radius: msg.range, arc: (msg.arc || 0.8) * 2, life: 0.22, maxLife: 0.22, color: isShield ? '#0284c7' : '#b91c1c' });
        const pdx = player.x - msg.x, pdy = player.y - msg.y;
        if(!player.downed&&inZone(sector(msg,msg.angle,msg.range,msg.arc||.8),player,player.r)){
          hurtPlayer(msg.dmg, msg.x, msg.y, null, `${msg.uid}_atk`);
        }
      }
    } else if (msg.type === 'ally_hit') {
      applyAllyHitFromGuest(msg,senderPeerId);
    } else if (msg.type === 'ally_stealth_kill' && isCoopHost() && dungeon) {
      const tgt = enemies.find(e => e.uid === msg.uid && e.hp > 0);
      if (tgt) {
        SFX.katanaDraw(); SFX.slash();
        vfx.push({ type: 'slash', x: tgt.x, y: tgt.y, angle: tgt.facingAngle, radius: 74, arc: 2.2, life: 0.32, maxLife: 0.32, color: '#991b1b' });
        onEnemyDeath(tgt, true);
      }
    } else if (msg.type === 'room_alert' && isCoopGuest() && dungeon) {
      const rm = dungeon.rooms[msg.roomId];
      if (rm && dungeon.lockedRoomId!==rm.id) {
        rm.state = 'combat'; dungeon.lockedRoomId = rm.id;
        teleportPlayerIntoRoom(rm, false);
        SFX.alert(); SFX.doorSeal();
      }
    } else if (msg.type === 'enemy_killed' && isCoopGuest()) {
      fallSprite(enemies.find(e=>e.uid===msg.uid));
      enemies = enemies.filter(e => e.uid !== msg.uid);
      addParticles(msg.x, msg.y, msg.color || '#f87171', (msg.eType === 'boss' || msg.eType === 'miniboss' || msg.eType === 'demon') ? 22 : 8, 170);
      vfx.push({ type: 'ring', x: msg.x, y: msg.y, r: (msg.r || 15) * 0.5, maxR: (msg.r || 15) * 2.1, color: msg.color || '#f87171', life: 0.24, maxLife: 0.24, lineW: 2 });
      grantPersonalKillRewards(msg.eType, msg.x, msg.y, !!msg.silentKill);
      updateHUD();
    } else if (msg.type === 'room_cleared' && isCoopGuest() && dungeon) {
      const rm = dungeon.rooms[msg.roomId];
      if (rm) { rm.cleared = true; rm.state = 'cleared'; }
      if (dungeon.lockedRoomId === msg.roomId) dungeon.lockedRoomId = null;
      SFX.upgrade();
      if (msg.isBoss) {
        dungeon.bossDefeated = true;
        if (!player.downed) player.hp = player.maxHp;
        if ((msg.floorNum || currentFloor) < 3) {
          if (rm) rm.stairsOpen = true;
          showBanner(`${lord('boss').name}伏诛 · 登阶之路已开`, 2.2);
        } else {
          dungeon.stageCompleted = true;
          if (activeSlotIdx >= 0 && saveSlots[activeSlotIdx]) {
            const cleared = saveSlots[activeSlotIdx].clearedMountains || [];
            if (!cleared.includes(currentMountainIdx)) cleared.push(currentMountainIdx);
            saveSlots[activeSlotIdx].clearedMountains = cleared;
            persistActiveSlot();
          }
          showBanner(`${lord('demon').name}伏诛 · 秘藏宝阁已启（每人可各自开启一次）！`, 2.6);
          btnLeaveStage.classList.remove('hidden');
        }

      } else if (msg.stealthCleared) {
        showBanner(`${rm ? rm.name : ''} · 潜行肃清，兵不血刃！`, 1.9);
      } else {
        showBanner(`${rm ? rm.name : ''} · 已肃清`, 1.4);
      }
      persistActiveSlot(); updateHUD();
    } else if (msg.type === 'spawn_chest_room' && isCoopGuest() && dungeon && msg.chestRoom && msg.corridor) {
      if (!dungeon.rooms.some(r => r.type === 'chest')) {
        const cr = { ...msg.chestRoom, chestPicked: false, winningChestIdx: Math.floor(Math.random() * 3), chests: (msg.chestRoom.chests || []).map(c => ({ x: c.x, y: c.y, opened: false, vanished: false })) };
        buildRoomNavGrid(cr);
        dungeon.rooms.push(cr);
        dungeon.corridors.push({ ...msg.corridor });
      }
    } else if (msg.type === 'revive_ally') {
      if (coop.role === 'host' && msg.targetId && msg.targetId !== 'P1') {
        coopSendTo(msg.targetId, msg);
        const ta = allies.get(msg.targetId);
        if (ta) ta.downed = false;
        return;
      }
      if ((!msg.targetId || msg.targetId === coop.myId) && player && player.downed) {
        player.downed = false;
        player.hp = Math.max(1, Math.round(player.maxHp * 0.5));
        player.invuln = 2.0;
        SFX.spring(); SFX.upgrade();
        vfx.push({ type: 'ring', x: player.x, y: player.y, r: 10, maxR: 120, color: '#4ade80', life: 0.55, maxLife: 0.55, lineW: 4 });
        addParticles(player.x, player.y, '#4ade80', 18, 175, { kind:'shard' });
        showBanner('队友施救成功 · 半血重返战阵！', 2.0);
        sendPlayerStateNow();
        updateHUD();
      }
    } else if (msg.type === 'team_wipe' && state === 'playing') {
      player.downed = true; player.hp = 0;
      triggerGameOver();

    }
  }
  btnCoopCreate.addEventListener('click', () => {
    if(!atHome()||state!=='coop_lobby')return;
    if (typeof Peer === 'undefined') { coopStatusText.textContent = 'PeerJS 离线，暂无法联机'; return; }
    teardownCoop(); const code = String(1000 + Math.floor(Math.random() * 9000));
    coop.role = 'host'; coop.myId = 'P1'; coop.roomCode = code; coopRoomCodeEl.textContent = code; coopRoomCodeEl.classList.remove('hidden');
    btnCoopCreate.disabled=btnCoopJoin.disabled=true;
    coopStatusText.textContent = '正在创建多人 P2P 房间（最多 4 人）…';
    coop.peer = new Peer(COOP_PREFIX + code);
    coop.peer.on('open',()=>{if(coop.roomCode!==code)return;resetCoopLobbyUI();if(state==='coop_lobby')returnHome()});
    coop.peer.on('connection', (conn) => {
      if(!atHome()||departing||rally){
        conn.on('open',()=>{conn.send({type:'away'});setTimeout(()=>conn.close(),300)});return;
      }
      if(coop.role!=='host'||coop.roomCode!==code){conn.close();return}
      if (coop.conns.size >= COOP_MAX_PLAYERS - 1) {
        conn.on('open', () => { try { conn.send({ type: 'room_full' }); setTimeout(()=>conn.close(),300); } catch (_) {} });
        return;
      }
      // Assign first free slot P2 / P3 / P4
      pruneStaleCoopPeers();
      let assignedId = 'P2';
      for (const cand of ['P2', 'P3', 'P4']) { if (!coop.conns.has(cand)) { assignedId = cand; break; } }
      coop.conns.set(assignedId, conn);
      coopConnStart.set(assignedId, Date.now());
      coopLastSeen.set(assignedId, Date.now());
      conn.on('open', () => {
        if(!atHome()||departing||coop.conns.get(assignedId)!==conn){conn.close();return}
        coopLastSeen.set(assignedId, Date.now());
        coop.connected = true; coop.active = true;
        btnCoopDisconnect.classList.remove('hidden');

        coopSendTo(assignedId, { type: 'welcome', yourId: assignedId, diff: coop.diff });
        sendCoopHello(assignedId);
        broadcastHostRoster();
      });
      conn.on('data', (data) => coop.conns.get(assignedId)===conn&&handleCoopDataMessage(data, assignedId));
      conn.on('close', () => {
        if(coop.conns.get(assignedId)!==conn)return;
        dropCoopPeer(assignedId);
      });
      conn.on('error', () => {
        if(coop.conns.get(assignedId)!==conn)return;
        dropCoopPeer(assignedId);
      });
      if (conn.peerConnection && conn.peerConnection.addEventListener) {
        conn.peerConnection.addEventListener('iceconnectionstatechange', () => {
          const st = conn.peerConnection?.iceConnectionState;
          if (st === 'failed' || st === 'closed') {
            if (coop.conns.get(assignedId) === conn) dropCoopPeer(assignedId);
          } else if (st === 'disconnected') {
            setTimeout(() => {
              if (coop.conns.get(assignedId) === conn && ['disconnected', 'failed', 'closed'].includes(conn.peerConnection?.iceConnectionState)) dropCoopPeer(assignedId);
            }, 2200);
          }
        });
      }
    });
    coop.peer.on('error',()=>{if(coop.roomCode===code&&!coop.connected){teardownCoop();resetCoopLobbyUI();coopStatusText.textContent='房间创建失败，请重试'}});
  });
  btnCoopCopy.addEventListener('click', () => { if (navigator.clipboard) navigator.clipboard.writeText(coop.roomCode).catch(() => {}); coopStatusText.textContent = `已复制房号 ${coop.roomCode}`; });
  btnCoopJoin.addEventListener('click', () => {
    if(!atHome()||state!=='coop_lobby')return;
    if (typeof Peer === 'undefined') { coopStatusText.textContent = 'PeerJS 离线'; return; }
    const code = (coopJoinInput.value || '').trim(); if (!code) return;
    teardownCoop(); coop.role = 'guest'; coop.roomCode = code; coopStatusText.textContent = `正在连接房间 ${code}…`;
    coop.peer = new Peer();
    resetCoopLobbyUI();coopStatusText.textContent='正在连接房间 '+code+'…';
    coop.peer.on('error',()=>{if(coop.roomCode===code&&!coop.connected){teardownCoop();resetCoopLobbyUI();coopStatusText.textContent='无法加入，请检查房号与网络'}});
    coop.peer.on('open', () => {
      if(coop.role!=='guest'||coop.roomCode!==code)return;
      const conn = coop.peer.connect(COOP_PREFIX + code); coop.hostConn = conn;
      conn.on('open', () => {
        if(coop.hostConn!==conn){conn.close();return}
        coop.connected = true; coop.active = true;
        btnCoopDisconnect.classList.remove('hidden');
        coopStatusText.textContent = `已加入房间 ${code}，等待房主同步队伍信息…`;
      });
      conn.on('data', (data) => coop.hostConn===conn&&handleCoopDataMessage(data, null));
      conn.on('close',()=>{
        if(coop.hostConn!==conn)return;
        teardownCoop();
        if(state==='coop_lobby'){resetCoopLobbyUI();coopStatusText.textContent='房间连接已关闭';return}
        if(dungeon)stageCommand('map',true);else if(departing){++transitionId;jianghuTransition.classList.remove('show');enterYard(saveSlots[activeSlotIdx])}
        showBanner('已与房主断开，返回自己的别院',2);
      });
    });
  });



// 暮色山门
const gateButtons=[...startOverlay.querySelectorAll('.menu-action-btn')];
function pickGate(b){for(const item of gateButtons)item.classList.toggle('lit',item===b)}
for(const b of gateButtons){
 b.textContent=b.textContent.replaceAll(' ','');
 for(const evt of ['focus','pointerenter'])b.addEventListener(evt,()=>pickGate(b));
}
pickGate(gateButtons[0]);
startOverlay.addEventListener('keydown',e=>{
 const i=gateButtons.indexOf(document.activeElement);
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){
  e.preventDefault();gateButtons[(i+(e.key==='ArrowUp'?gateButtons.length-1:1))%gateButtons.length].focus();
 }
});
function enterScroll(){
 initAudio();openSaveSelect('solo');
 saveOverlay.animate([{clipPath:'polygon(0 0,0 0,0 50%,0 80%,0 100%,0 100%)'},
  {clipPath:'polygon(0 0,65% 0,35% 50%,55% 80%,33% 100%,0 100%)',backgroundColor:'#100f14'},
  {clipPath:'polygon(0 0,100% 0,100% 50%,100% 80%,100% 100%,0 100%)'}],{duration:420,easing:'ease-out'});
}
let lastGate=0;
function drawGate(now){
 if(now-lastGate<40)return;
 lastGate=now;
 const t=now/1000;
 if(state==='class'){
  document.querySelectorAll('.class-card canvas').forEach((cv,i)=>{
   const g=cv.getContext('2d'),q=(t*.37+i*.3)%1;
   g.clearRect(0,0,344,384);g.imageSmoothingEnabled=false;
   const attack=(cv.parentNode.matches(':hover,:focus-visible')||matchMedia('(pointer:coarse)').matches&&Math.floor(t/4)%3===i)&&q<.43;
   if(attack&&i===2&&isAssetReady(ASSET_IMGS.spearwork)){
    const [frame,dx,dy,angle]=sampleSpear(2,q/.43);
    g.save();g.translate(107+dx,312-dy);g.scale(1.36,1.36);
    drawPoleFighter(g,frame,0,angle,false);g.restore();
   }else if(attack&&i!==2&&isAssetReady(ASSET_IMGS.unit1)&&isAssetReady(ASSET_IMGS.unit2)){
    const index=[6,7,9,11,12,13,15,17][Math.min(7,Math.floor(q*8/.43))];
    g.drawImage(ASSET_IMGS[i?'unit1':'unit2'],index%6*224,(index/6|0)*144,224,144,-60,66,468,308);
    g.save();g.translate(127,235);g.rotate(-.4);motif(g,i?3:11,181,q/.43);g.restore();
   }else if(isAssetReady(ASSET_IMGS.legends)){
    const bob=Math.floor(Math.sin(t*3+i)*3);
    g.drawImage(ASSET_IMGS.legends,i*344,0,344,384,0,bob,344,384-bob);
   }
  });return;
 }
 if(state!=='start')return;
 const g=document.getElementById('wind').getContext('2d');
 g.clearRect(0,0,1360,766);g.save();g.scale(2,2);
 const {line:L}=inkBrush(g,1);
 // 雾带穿过远峰，在崖边消散。
 for(let j=0;j<10;j++){
  const u=(j*.629+t*.019)%1,x=309-320*u,y=146+10*j+Math.sin(t*.36+j)*4;
  g.globalAlpha=.031*Math.sin(u*Math.PI);
  for(let z=0;z<15;z++){
   const a=Math.sin(z*.7+2*j);
   L(x+z*4-16,y+a*3,x+z*4+20,y+a*3,'#fff0dd',3);
  }
 }
 g.globalAlpha=1;
 for(let i=0;i<9;i++){
  const x=668-(t*13+50*Math.sin(9*i)+138)%710,y=77+Math.sin(t*.87+i*8)*6+i*4;
  const d=3*Math.sin(i+t*6);
  L(x-4,y-d,x,y,'#492e38');L(x,y,x+4,y-d,'#492e38');
 }
 for(const [x,y,dx,dy,c] of [[519,130,37,16,'#ab1322'],[516,135,33,16,'#ea4026'],[487,197,50,43,'#ae1829'],[491,151,35,22,'#e8cabe'],[405,182,-49,12,'#99162a'],[624,150,51,53,'#791a25']]){
  for(let j=1;j<39;j++){
   const u=j/38,yy=y+dy*u+u*4*Math.sin(u*6-t*4);
   L(x+dx*u,yy,x+dx*u,yy+3*(1-u),c);
  }
 }
 for(let j=0;j<24;j++){
  const u=(j*.617+t*.05)%1,x=715-u*820,y=(j*83+t*17)%397-8;
  L(x,y,x+4*Math.cos(t*4+j),y+2,j%3?'#d26232':'#ffbd63',j%2+1);
 }
 g.restore();
}


  function loop(now) {
    drawGate(now);
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000)); lastTime = now;
    if (state === 'map' || (state === 'forge'&&!fromSmith) || (state === 'equip' && equipReturnState === 'map') || (state === 'coop_lobby' && coopReturnState === 'map')) renderWorldMap(dt);
    else { if(!panelMode||isCoopLive())update(dt); render(); }
    yardHUD();
    tickDeck();
    animId = requestAnimationFrame(loop);
  }

  const btnCheckUpdate = document.getElementById('btnCheckUpdate'), updateStatusText = document.getElementById('updateStatusText');
  async function checkForUpdates(manual = false) {
    const loc = window.location;
    if (!(loc && loc.protocol === 'https:' && loc.hostname && loc.hostname !== 'localhost' && loc.hostname !== '127.0.0.1')) {
      if (manual && updateStatusText) updateStatusText.textContent = `当前 v${GAME_VERSION} · 线上部署后支持检测`; return;
    }
    try {
      const res = await fetch(`${loc.origin}${loc.pathname}?_chk=${Date.now()}`, { cache: 'no-store' });
      const m=(await res.text()).match(/<title>墨锋斩潮 v([^<]+)</);
      if (m && m[1] && m[1] !== GAME_VERSION) { updateStatusText.textContent = `发现新版本 v${m[1]}，即将刷新…`; setTimeout(() => loc.reload(), 650); }
      else if (manual) updateStatusText.textContent = `已是最新版本 v${GAME_VERSION}`;
    } catch (_) { if (manual) updateStatusText.textContent = `检测失败，当前 v${GAME_VERSION}`; }
  }
  if (btnCheckUpdate) btnCheckUpdate.addEventListener('click', () => { initAudio(); checkForUpdates(true); });

// 武学编号固定，存档只保存本角色已购、已装备和已发现的招式。
// Numeric ids stay distinct from dodge (16) and the HUD glyphs (17–23).
const arts=[
 ['踏雪无痕',200,2.4,180,.22,22,'穿行125%，前0.16秒无敌，原地留影。下次普攻回身双斩。'],
 ['燕返',300,3.5,275,.25,28,'飞刃去程140%，悬停0.8秒。再按瞬移接刀斩175%，否则飞回120%。'],
 ['碎星',250,2.8,109,.35,26,'三斩各70%，连续第三次改为五斩各65%。可随刃转向。'],
 ['移形换影',350,3.2,240,.2,20,'与所指残影换位，路径150%，1秒内下次攻击必暴。无影时向前置影。'],
 ['千叶落',600,6.0,230,.38,38,'目标处落刃2秒，半径155，八段各48%，减速30%。'],
 ['暗香',500,5.5,120,.29,32,'隐匿1.8秒，移速提高45%，留影引开小兵，破隐额外160%。'],
 ['万影归宗',1500,18,230,.48,75,'立刻生三影。6秒内容纳六影，模仿伤害55%，身法少耗30%。结束时群影穿敌。'],
 ['听风',450,4.5,150,.28,22,'0.55秒内遇袭，绕背反斩280%，回20影息，留下两影。'],
 ['锁龙',300,3,285,.36,0,'攻势飞身斩165%，守势拉敌140%。首领不可拉动，改为飞身接近。','钩三敌，再接重斩。'],
 ['金钟罩',500,5,110,.32,30,'获25%生命护盾4秒，吸伤化为下次攻击的额外伤害。再按震碎护盾。','提升至40%，同伴获得15%护盾。'],
 ['撼山靠',200,2,165,.29,0,'冲锋。攻势击退180%，守势挡击130%。撞墙追加100%。','落点追加250%盾震。'],
 ['断江',250,1.5,310,.31,15,'剑气190%。守势先挡再斩，挡住后提高至300%。','三道剑气各180%。'],
 ['镇山河',700,6,160,.41,35,'立阵6秒，自身减伤25%，同伴15%，敌人减速30%。再按拔剑震击200%。','阵内霸体，拔剑追加震击。'],
 ['以牙还牙',400,3,192,.24,0,'举盾2.5秒，格挡蓄一劲，完美格挡蓄两劲，最多四劲。再按反斩160%＋每劲90%。','起手两劲，范围扩大。'],
 ['力劈华山',800,3,244,.5,40,'按住蓄力1.5秒，霸体减伤35%，劈斩240%至540%。完美格挡后2秒可瞬发满蓄。','向前追加280%地裂。'],
 ['霸王卸甲',1500,16,155,.41,90,'双手剑7秒，攻速+30%，范围+20%，进攻耗意降低30%，减伤20%，不能举盾。','命中延时，最多3秒。'],
 ['闪避',0,1,115,.22,0,'沿移动方向闪避，前0.16秒无敌。'],...Array(7).fill(null),
 ['游龙步',200,1.5,240,.22,0,'调整到枪锋距离并平刺120%，无目标时滑步。变招 · 回身贯刺。','可连续转向三次。'],
 ['破阵',300,2,200,.26,0,'突刺175%，推小兵至枪尖，遇首领借力后撤。变招 · 踏步重刺。','追加反向贯穿。'],
 ['百鸟朝凤',500,2,165,1.2,2,'连刺十二枪，各38%，可移动转向。连续枪尖命中渐强。变招 · 穿心刺。','十八枪，末尾追加贯虹。'],
 ['横扫千军',350,2.5,165,.42,0,'旋扫180%，将近敌推至枪锋。变招 · 沉身上挑。','反扫后砸地。'],
 ['寒星点月',550,3,300,.29,1,'投枪220%，再按飞身取枪，路径150%。离手时可用拳脚，3秒自动收枪。变招 · 拔枪重扫。','落枪震荡，取回穿刺。'],
 ['盘龙守',450,3,82,.32,0,'旋枪1.5秒，挡箭，每0.3秒扫45%。前0.2秒反射箭矢，近战精准防御得势。变招 · 螺旋突刺。','移动防御，结束释放枪气。'],
 ['踏云',800,4,220,.78,2,'腾空避地面攻击，空中再按选择落点，落地260%。变招 · 落地挑枪。','空中再冲，落地震两次。'],
 ['龙战于野',1500,15,160,.34,4,'7秒普攻三刺各55%，枪锋80至160，游身恢复加快50%，变招+35%，枪尖命中减冷却。','每三次变招追加追击枪影。'],
 ['断魂',650,4.5,250,.27,36,'追斩220%，敌血低于30%时350%。斩杀刷新并返12影息。'],
 ['一念无生',1500,18,335,.42,75,'隐匿蓄力至1.2秒，拔刀450%至850%。背刺额外25%，斩杀返一半消耗。'],
 ['震岳',350,2,150,.36,25,'攻势砸地220%，守势盾震160%，晕小兵1秒。','连续三次震击。'],
 ['万夫莫开',1500,16,195,.44,90,'7秒重盾，护盾35%，格挡变宽，完美窗口+0.12秒，盾反震击，同伴减伤15%。结束按格挡次数反斩。','完美格挡回复护盾。'],
 ['定海',550,3,155,.58,1,'撑枪旋踢130%，拔枪横扫170%。变招 · 低身扫枪。','追加腾空下刺。'],
 ['银龙破九霄',1500,15,380,.58,4,'银龙贯穿六段各100%，末端爆发250%，恢复一次游身。','银龙回旋，追加贯穿。']
].map((v,id)=>{
 if(!v)return null;
 const [name,price,cd,r,dur,cost,desc,boost]=v;
 return {id,name,price,cd,r,dur,cost,desc,boost,ult:price===1500,color:['#fb907b','#98cde7','#fee59b','#c8b0ed','#fa865d','#72cabe'][id%6]};
});
const schools={assassin:[0,1,2,3,4,7,5,32,6,33],warrior:[10,11,8,34,9,13,14,12,15,35],lancer:[24,25,27,26,28,29,30,36,31,37]};
const ownIds=()=>schools[player.classId];
const gauges={assassin:['影息','breath',100,'#de6967'],warrior:['战意','will',150,'#edae47'],lancer:['枪势','momentum',6,'#78cddb']};
const gauge=()=>gauges[player.classId];
const skillKeys='ZXCV';
function restoreBook(slot){
 const ids=ownIds();
 player.arts=ids.filter(id=>slot.arts?.includes(id));
 let ult=false;
 player.slots=Array.from({length:4},(_,i)=>{
  const id=slot.slots?.[i];
  if(!player.arts.includes(id)||slot.slots.indexOf(id)!==i)return null;
  if(arts[id].ult){if(ult)return null;ult=true}
  return id;
 });
}
function newKit(){return {
 cd:Array(arts.length).fill(0),tasks:[],shots:[],fields:[],shadows:[],root:0,busy:0,hard:0,
 momentum:0,returnCD:0,steps:2,power:0,wheel:0,breath:100,stance:'攻',
 will:30,echo:0,guard:0,counter:0,peak:null,ward:0,serial:0
}}


let strokes=[],aimDrag=null;
function clearMoves(keep){
 if(player?.kit?.fields?.length&&isCoopLive())coopSend({type:'field_end'});
 if(player){
  const old=player.kit;
  player.kit=newKit();if(keep&&old){for(const key of ['cd','steps','returnCD','breath','momentum','will','fade'])player.kit[key]=old[key]}
  player.artPose=null;player.shieldHp=0;player.warriorSpinTimer=0;
 }
 strokes=[];aimDrag=null;if(el("cancelArt"))el("cancelArt").hidden=true;
}
const wears=(...ids)=>ids.every(n=>player.slots.includes(n));
const actionLocked=()=>player?.kit?.busy>0||player?.kit?.peak!=null;
const major=e=>['boss','demon'].includes(e.type);
const direction=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const at=(o,a,d)=>({x:o.x+Math.cos(a)*d,y:o.y+Math.sin(a)*d});
const clampPoint=(o,a,d)=>{const p=at(o,a,d);return clampDashToWalkable(o.x,o.y,p.x,p.y,o.r||7)};
// Timer callbacks capture this value, never a mutable player or ally.
function castPoint(o){return {x:o.x,y:o.y,roomId:dungeon.currentRoomId}}
const liveFoes=(o=player,r=500)=>enemies.filter(e=>e.hp>0 && distance(o,e)<=r+e.r&&e.roomId===(o.roomId??dungeon.currentRoomId)&&hasLineOfSight(o.x,o.y,e.x,e.y,dungeon.rooms[e.roomId]));
const arcFoes=(o,a,r,w)=>liveFoes(o,r).filter(e=>inZone(sector(o,a,r,w),e,e.r));
function targetFor(a,r,manual){
 const list=manual?arcFoes(player,a,r,.83):liveFoes(player,r);
 return list.sort((l,r)=>distance(player,l)-distance(player,r))[0];
}
function pointSeg(o,b,e){
 const dx=b.x-o.x,dy=b.y-o.y,t=Math.min(1,Math.max(0,((e.x-o.x)*dx+(e.y-o.y)*dy)/(dx*dx+dy*dy||1)));
 return Math.hypot(e.x-o.x-dx*t,e.y-o.y-dy*t);
}
function later(time,fn){player.kit.tasks.push({time,fn})}
function hurtArt(e,m,id,forceCrit=false,kb=0,a=0,origin=player,source){
 if(e.hp<=0||state!=='playing')return;
 if(major(e))kb=0;
 dealDamage(e,player.dmgBase*m,Math.cos(a)*kb,Math.sin(a)*kb,true,arts[id].color,false,origin.x,origin.y,{forceCrit,art:id,source});
}
function ailment(e,key,amount){
 if(key==='pin'&&!major(e))e.pin=amount;
 if(key==='stun')e.freezeTimer=Math.max(e.freezeTimer||0,amount*(major(e)?.2:1));
 if(key==='slow')e.mountainSlow=amount;

 if(isCoopGuest())coopSend({type:'art_status',uid:e.uid,key,amount});
}

function markPose(u,id,a,t,move,reach){
 u.artPose={id,a,left:t,dur:t,move};
 if(u.classId==='lancer')u.artPose.side=Math.abs(Math.cos(a))>.25?Math.sign(Math.cos(a)):u.faceDir||1;
 if(id===26&&reach>0&&(move===1||move===2))u.artPose.cut=makeSweep(a,move,Number.isFinite(reach)&&reach>0&&reach<=300?reach:148);
}
function stroke(id,o,a=0,r=arts[id].r,t=arts[id].dur,variant=0,remote=''){
 const f={id,x:o.x,y:o.y,a,r,t,left:t,variant,remote};
 strokes.push(f);

 if(!remote&&isCoopLive())coopSend({type:'art_fx',...f,fromId:coop.myId});
}
function receiveArt(m,sender){
 if(!m||!isCoopLive())return false;
if(m.type==='finisher'&&player&&isCoopGuest()){finishReward(m.id);return true}
if(m.type==='field_end'){
 const pid=sender||m.fromId;strokes=strokes.filter(s=>s.id!==12||s.remote!==pid);
 if(isCoopHost())coopSend({...m,fromId:pid},pid);return true;
}
 if(m.type==='spear_deflect'&&isCoopHost()){
  const u=allies.get(sender);
  if(u?.classId==='lancer')enemyBullets=enemyBullets.filter(b=>b.arrow!==m.arrow||distance(b,u)>180);
  return true;
 }
 if(m.type==='art_status'&&isCoopHost()){
  const e=enemies.find(e=>e.uid===m.uid);
  if(!e||!Number.isFinite(m.amount))return true;
  if(m.key==='shift'&&Number.isFinite(m.angle))slide(e,m.angle,Math.min(330,Math.max(0,m.amount)));
  else if(m.key==='weight')heavyImpact(e,Math.max(0,m.amount));
  else if(['slow','pin','stun'].includes(m.key))ailment(e,m.key,Math.min(2.5,Math.max(0,m.amount)));
  return true;
 }
 if(m.type==='art_fx'||m.type==='art_pose'){
  const pid=sender||m.fromId;
  if(!Number.isInteger(m.id)||!arts[m.id]||!Number.isFinite(m.a)||!(m.t>0&&m.t<=6)||!dungeon||pid===coop.myId)return true;
  if(m.type==='art_pose'){const u=allies.get(pid);if(u)markPose(u,m.id,m.a,m.t,Number.isInteger(m.move)?m.move:undefined,m.reach)}
  else if(Number.isFinite(m.x)&&Number.isFinite(m.y)&&m.r>=0&&m.r<=1200){
   stroke(m.id,m,m.a,m.r,m.t,m.variant,pid);
   if(!atHome()&&m.id===9&&m.variant===2&&distance(player,m)<=160&&!player.downed){
    player.shieldHp=Math.max(player.shieldHp,Math.ceil(player.maxHp*.15));player.kit.ward=4;
   }
  }
  if(isCoopHost())coopSend({...m,fromId:pid},pid);return true;
 }
 if(m.type==='paid_return'){
  if(isCoopHost())coopSend(m,sender);
  const a=allies.get(sender||m.fromId);if(a){a.downed=false;a.hp=m.hp}
  if(state==='gameover'&&dungeon){gameOverOverlay.classList.add('hidden');state='playing';syncClassControls()}
  return true;
 }
 return false;
}
// All delayed hits live in the current kit. Changing floors or dying cancels them.
const flashNeed=()=>.8,spinNeed=()=>1;
function refill(n){
 const [,key,limit]=gauge(),k=player.kit;
 k[key]=Math.min(limit,k[key]+n);
}
function gainWill(n){if(player.classId==='warrior')refill(n)}
function killWill(){
 if(player.classId==='warrior')gainWill(5);
 if(player.classId==='assassin')refill(6);
}
function gainSpear(n){refill(n);player.kit.fade=8}
function rate(k,key,delay){
 if((k[key]??-1)>elapsedTime)return false;
 k[key]=elapsedTime+delay;return true;
}
function masteryHit(e,srcX,srcY,opts){
 const p=player,k=p.kit;
 let m=1,bonus=0,crit=false;
 k.lastFight=elapsedTime;
 if(p.classId==='assassin'){
  if(opts?.art==null&&rate(k,'plainGain',.22))refill(6);
  const back=Math.abs(normalizeAngle(Math.atan2((srcY??p.y)-e.y,(srcX??p.x)-e.x)-(e.facingAngle||0)))>2*Math.PI/3;
  if(back){m*=opts?.art===33?1.6:1.35;if(rate(k,'backGain',.24))refill(10)}
  if(k.shroud&&opts?.source!=="残影"){bonus+=1.6*p.dmgBase;k.shroud=0}
  if(k.crit){crit=true;k.crit=0}
 }else if(p.classId==='warrior'){
  if(k.fury&&k.extended&&k.extra<3&&rate(k,'furyGain',.4)){k.fury+=.5;k.extra+=.5}
  if(k.stored){bonus=k.stored;k.stored=0}
  if([8,10,13].includes(opts?.art)&&k.rewardId!==k.serial){gainWill(12);k.rewardId=k.serial}
 }
 return {m,bonus,crit};
}
function poseArt(id,a,t,move){
 markPose(player,id,a,t,move);
 if(isCoopLive())coopSend({type:'art_pose',id,a,t,move,fromId:coop.myId});
}
function area(id,o,a,r,m,half=Math.PI,variant=0){
 const zone=sector(o,a,r,half);
 stroke(id,o,a,r,Math.min(.5,arts[id].dur+.1),variant);hitBoxes(zone);
 const targets=arcFoes(o,a,r,half);
 for(const e of targets)hurtArt(e,m,id,false,0,a,o);
 return targets;
}
function dash(id,a,d,t,damage=0,finish=null){
 const p=player,k=p.kit,start=castPoint(p),end=clampPoint(p,a,d);
 k.travel={start,end,a,t,id,time:0,damage,finish,hits:new Set()};
 stroke(id,start,a,distance(start,end),t);
}
function stepTravel(k,dt){
 const m=k.travel,p=player,from=castPoint(p);
 m.time+=dt;
 const f=1-(1-Math.min(1,m.time/m.t))**2;
 p.x=m.start.x+(m.end.x-m.start.x)*f;p.y=m.start.y+(m.end.y-m.start.y)*f;
 if(m.damage){
  hitBoxes(lane(from,p,27));
  for(const e of liveFoes(p,260)){
   if(m.hits.has(e)||pointSeg(from,p,e)>e.r+27)continue;
   m.hits.add(e);let mult=m.damage;
   if(m.id===10&&!major(e)&&slide(e,m.a,distance(p,m.end)+66)){
    mult+=1;ailment(e,'stun',1);addShake(4);
   }
   if(m.id===25&&!m.fetch&&!major(e))slide(e,m.a,distance(p,m.end)+109);
   if(m.id===25&&!m.fetch&&distance(m.start,e)>=(k.power?80:110)){
 mult*=1.5;if(!m.gained){gainSpear(1);m.gained=true}
}
   hurtArt(e,mult,m.id,false,0,m.a,from);
  }
 }
 if(m.time>=m.t){k.travel=null;m.finish?.(m)}
}
function shadows(k){return k.shadows.filter(c=>c.left>0)}
function leaveEcho(atPoint=player,decoy=false){
 const k=player.kit;
 const c={...castPoint(atPoint),left:k.army?Math.max(4,k.army+.12):4,decoy};
 k.shadows=[...shadows(k),c].slice(k.army?-6:-3);return c;
}
function copySlash(a,r,w,flash=0,mult=1){
 const k=player.kit;
 for(const c of shadows(k)){
  const ratio=k.army?.55:.35;
  later(.13,()=>{
   if(!shadows(k).includes(c))return;
   markPose(c,flash?6:2,a,.28);
   const end=clampPoint(c,a,r),z=flash?lane(c,end,w):sector(c,a,r,w*.58);
   stroke(flash?6:2,c,a,flash?distance(c,end):r,.3,1);hitBoxes(z);
   for(const e of liveFoes(c,r+(flash?w:0)))if(inZone(z,e,e.r)){
    hurtArt(e,ratio*mult,3,false,0,a,c,'残影');
    if(rate(k,'echoGain',.25))refill(2);
   }
  });
 }
}
function counterStrike(x,y,attacker){
 const p=player,k=p.kit;if(!k.counter)return false;
 const e=attacker?.hp>0?attacker:liveFoes(p,500).sort((a,b)=>distance(a,p)-distance(b,p))[0];
 if(!e)return false;
 k.counter=0;k.busy=.19;p.invuln=.45;
 leaveEcho();leaveEcho(clampPoint(p,direction(e,p)+1,52));behind(e);
 const a=direction(p,e);poseArt(7,a,.34);stroke(7,p,a,118,.32,3);SFX.parry();
 hurtArt(e,2.8,7);refill(20);return true;
}
function inMountain(o=player){return player.kit.fields.some(f=>f.left>0&&distance(f,o)<=f.r)}
function guardStrike(perfect){
 const k=player.kit;
 k.stance=perfect?'攻':'守';gainWill(perfect?35:12);
 if(k.echo)k.absorb=Math.min(4,k.absorb+(perfect?2:1));
 if(k.fort)k.blocks++;
 if(k.swordGuard)k.repel=true;
 if(!perfect)return;
 k.crush=2;signalLesson('parry');
 if(k.fort&&k.iron)player.shieldHp=Math.min(player.maxHp*.45,player.shieldHp+player.maxHp*.1);
 const choice=player.slots.filter(id=>id!=null&&!arts[id].ult&&k.cd[id]>0).sort((a,b)=>k.cd[b]-k.cd[a])[0];
 if(choice!=null){k.cd[choice]=0;showStatus(arts[choice].name+' · 再起')}
}
function echoStrike(a){
 const k=player.kit,n=k.absorb;k.echo=0;k.absorb=0;releaseWarriorDefPress();
 poseArt(13,a,.4);area(13,player,a,k.wide?246:192,1.6+.9*n,1.23,n+1);k.stance='攻';
}
function splinter(){
 const k=player.kit;k.guard=0;player.shieldHp=0;area(9,player,0,110,1.8,Math.PI,1);
}
function pullSword(){
 const k=player.kit,f=k.fields.pop();if(!f)return;
 strokes=strokes.filter(s=>s!==f.fx);area(12,f,0,160,2,Math.PI,1);
 if(f.plus)later(.2,()=>area(12,f,0,160,2,Math.PI,1));
 if(isCoopLive())coopSend({type:'field_end'});
}
function warriorArt(id,a,target,again,plus,held,def){
 const p=player,k=p.kit,o=castPoint(p);
 k.stance=[9,12,13,35].includes(id)?'守':'攻';
 switch(id){
 case 10:
  if(def){p.isBlocking=true;p.blockTime=.4;k.swordGuard=.29}
  dash(id,a,165,.29,def?1.3:1.8,()=>{if(plus)area(34,p,0,146,2.5)});break;
 case 11:{
  const fire=(b,m)=>projectile(11,castPoint(p),b,310,26,.4,e=>hurtArt(e,m,11));
  if(plus){for(const d of [-.29,0,.29])fire(a+d,1.8)}
  else if(def){k.repel=false;p.isBlocking=true;p.blockTime=0;k.swordGuard=.3;later(.3,()=>fire(a,k.repel?3:1.9))}
  else fire(a,1.9);break;
 }
 case 8:{
  const targets=[target,...arcFoes(p,a,285,1.25).filter(e=>e!==target)].slice(0,plus?3:1);
  for(const e of targets){
   const d=distance(o,e),dir=direction(o,e);
   stroke(8,o,dir,d,.32);
   if(def&&!major(e))slide(e,dir+Math.PI,Math.max(0,d-53));
   else if(e===target)dash(16,dir,Math.max(0,d-56),.19);
   hurtArt(e,def?1.4:1.65,8);
  }
  if(plus)later(.23,()=>area(14,p,a,157,2.4,1.15));break;
 }
 case 34:{
  const smash=r=>{const list=area(34,o,a,r,def?1.6:2.2);if(def)for(const e of list)if(!major(e))ailment(e,'stun',1);addShake(3)};
  smash(150);if(plus){later(.22,()=>smash(177));later(.44,()=>smash(205))}break;
 }
 case 9:
  if(again){splinter();break}
  k.guard=4;p.shieldHp=Math.max(p.shieldHp,Math.ceil(p.maxHp*(plus?.4:.25)));
  stroke(id,p,a,96,.46,plus?2:0);break;
 case 13:
  if(again){echoStrike(a);break}
  k.echo=2.5;k.absorb=plus?2:0;k.wide=plus;p.isBlocking=true;p.blockTime=0;stroke(id,p,a,76,.31);break;
 case 14:{
  const f=k.crush?1:Math.min(1,held/1.5);k.crush=0;
  for(const e of area(id,o,a,244,2.4+3*f,.72))weightedHit(e,f===1?50:30);
  if(plus)later(.16,()=>projectile(14,o,a,290,39,.45,e=>hurtArt(e,2.8,14),1));
  addShake(4+f*3);break;
 }
 case 12:
  if(again){pullSword();break}
  stroke(12,o,a,160,6);k.fields.push({...o,r:160,left:6,plus,fx:strokes.at(-1)});break;
 case 15:
  k.echo=0;k.fort=0;k.fury=7;k.extended=plus;k.extra=0;k.heavyChain=0;stroke(15,p,a,135,.6);break;
 case 35:
  k.fury=0;k.fort=7;k.ward=7;k.iron=plus;k.blocks=0;
  p.shieldHp=Math.max(p.shieldHp,Math.ceil(p.maxHp*.35));stroke(id,p,a,190,.51);break;
 }
}
function assassinArt(id,a,range,target,again,held){
 const p=player,k=p.kit,o=castPoint(p),s=arts[id];
 switch(id){
 case 0:leaveEcho();k.twin=2;p.invuln=Math.max(p.invuln,.16);dash(id,a,180,.22,1.25);break;
 case 1:{
  if(again){
   const end=k.blade;leaveEcho();k.blade=null;
   Object.assign(p,clampPoint(p,direction(p,end),distance(p,end)));area(2,p,a,119,1.75);break;
  }
  const point=clampPoint(p,a,range??s.r),len=distance(o,point);
  projectile(1,o,a,len,17,.26,e=>hurtArt(e,1.4,1,false,0,a,o));
  later(.26,()=>{
   k.blade=point;stroke(1,point,a,22,.8,2);
   later(.8,()=>{if(k.blade===point){
    k.blade=null;projectile(1,point,direction(point,p),distance(point,p),18,.3,e=>hurtArt(e,1.2,1,false,0,a,point));
   }});
  });break;
 }
 case 2:{
  k.series=k.seriesTime?(k.series%3)+1:1;k.seriesTime=1.6;
  const n=k.series===3?5:3,m=n===3?.7:.65;
  for(let j=0;j<n;j++)later(.065*j,()=>{
   const b=j?p.aimAngle:a;area(id,p,b,109,m,1.04,j%2);copySlash(b,109,1.8,0,m);
  });break;
 }
 case 3:{
  const c=shadows(k).sort((l,r)=>Math.abs(normalizeAngle(direction(o,l)-a))-Math.abs(normalizeAngle(direction(o,r)-a)))[0];
  if(!c){leaveEcho(clampPoint(p,a,range??186));stroke(3,p,a,100,.29);break}
  const z=lane(o,c,24);stroke(6,o,direction(o,c),distance(o,c),.25,1);
  for(const e of liveFoes(o,distance(o,c)+24))if(inZone(z,e,e.r))hurtArt(e,1.5,3);
  p.x=c.x;p.y=c.y;Object.assign(c,o);k.crit=1;break;
 }
 case 4:{
  const dest=clampPoint(p,a,range??(target?distance(p,target):210));
  stroke(id,dest,0,155,2);
  for(let n=0;n<8;n++)later(.25*n,()=>{for(const e of liveFoes(dest,155)){hurtArt(e,.48,id,false,0,0,dest);ailment(e,'slow',.34)}});
  break;
 }
 case 5:leaveEcho(p,true);k.shroud=1.8;stroke(5,p,a,100,.47);break;
 case 7:k.counter=.55;stroke(7,p,a,70,.55);break;
 case 32:case 33:{
  const boss=id===33,m=boss?4.5+4*Math.min(1,held/1.2):target.hp<target.maxHp*.3?3.5:2.2;
  const end=clampPoint(p,a,Math.max(0,distance(p,target)-37));
  leaveEcho();Object.assign(p,end);stroke(id,o,a,distance(o,end)+37,.35);

  hurtArt(target,m,id,false,0,a,o);break;
 }
 case 6:
  k.army=6;for(let j=0;j<3;j++)leaveEcho(clampPoint(p,a+j*2.094,90));
  stroke(6,p,a,230,.42);break;
 }
}
function finishReward(id){
 if(id===32){player.kit.cd[32]=0;refill(12)}
 if(id===33)refill(35);
}


function mend(n){
 if(player.noHealTimer>0||player.downed)return;
 player.hp=Math.min(player.maxHp,player.hp+n);
}
function heavyImpact(e,force){
 if(!major(e)||!force||e.hp<=0||e.poiseLock>elapsedTime)return;
 if(e.telegraph?.kind==='court'&&!e.telegraph.basic&&e.type==='demon')return;
 e.strain=(elapsedTime-e.lastHeavy>4?0:e.strain||0)+Math.min(50,force);
 e.lastHeavy=elapsedTime;
 if(e.strain<(e.type==='boss'?65:95))return;
 e.strain=0;e.poiseLock=elapsedTime+5;e.freezeTimer=.92;e.telegraph=null;e.ritual=[];e.dashTimer=0;
 addShake(4);addParticles(e.x,e.y-25,'#ffd272',12,120);SFX.shieldBreak();
}
function weightedHit(e,force){
 if(!major(e))return;
 if(isCoopGuest())coopSend({type:'art_status',uid:e.uid,key:'weight',amount:force});
 else heavyImpact(e,force);
}
function slide(e,a,d){
 if(e.dummy)return false;
 if(major(e))return false;
 const end=clampDashToWalkable(e.x,e.y,e.x+Math.cos(a)*d,e.y+Math.sin(a)*d,e.r,e.roomId);
 const stopped=distance(e,end)<d-3;
 if(isCoopGuest())coopSend({type:'art_status',uid:e.uid,key:'shift',angle:a,amount:d});
 e.x=end.x;e.y=end.y;e.vx=e.vy=0;
 return stopped;
}
function projectile(id,o,a,len,width,time,hit,v=0){
 const start=castPoint(o),end=clampPoint(start,a,len);
 stroke(id,start,a,distance(start,end),time,v);
 player.kit.shots.push({start,end,a,width,time,hit,age:0,seen:new Set()});
}
function stepShots(k,dt){
 for(const s of [...k.shots]){
  const len=distance(s.start,s.end);
  const from=at(s.start,s.a,len*s.age/s.time);
  s.age=Math.min(s.time,s.age+dt);
  const to=at(s.start,s.a,len*s.age/s.time);
  hitBoxes(lane(from,to,s.width));
  for(const e of liveFoes(from,distance(from,to)+s.width)){
   const uid=e.uid??e;
   if(s.seen.has(uid)||pointSeg(from,to,e)>e.r+s.width)continue;
   s.seen.add(uid);s.hit(e);
  }
 }
 k.shots=k.shots.filter(s=>s.age<s.time);
}
function behind(e){
 const a=direction(player,e),d=distance(player,e)+player.r+e.r+7;
 const end=clampPoint(player,a,d);
 if(distance(end,e)<player.r+e.r){
  for(const turn of [1,-1,1.57,-1.57]){
   const side=at(e,a+turn,player.r+e.r+6);
   if(isPointWalkable(side.x,side.y,player.r,e.roomId)&&hasLineOfSight(player.x,player.y,side.x,side.y,dungeon.rooms[e.roomId])){Object.assign(end,side);break}
  }
 }
 Object.assign(player,end);player.aimAngle=direction(player,e);
}
function secondUse(id,k){
 return !!(id===1&&k.blade||id===9&&k.guard||id===12&&k.fields.length||id===13&&k.echo||id===24&&k.turns&&k.turnWindow||id===28&&k.lodged||id===30&&k.flight);
}
function costOf(id){
 const k=player.kit;
 if(secondUse(id,k))return 0;
 let n=arts[id].cost;
 if(k.army&&[0,1,3,32].includes(id)||k.fury&&[11,14,34].includes(id))n=Math.ceil(n*.7);
 return k.discount?Math.max(0,n-1):n;
}
function cancelHold(){
 const k=player?.kit;if(k){k.peak=k.hold=null}
}
function beginSkill(id){
 if(!player||state!=='playing'||player.downed||panelMode||teamBag||id==null)return;
 const k=player.kit;
 if(id===16)cancelHold();if(k.hold||k.cd[id]&&!secondUse(id,k))return;
 k.hold={id,time:0};
 if(id===14||id===33){
  if(!k.travel&&!k.hard&&k[gauge()[1]]>=costOf(id)){resetAllWeaponHolds();k.peak=0}
 }
}
function releaseSkill(id,a=null,r=null){
 const h=player?.kit?.hold;
 if(h?.id!==id||!h)return;
 cancelHold();cast(id,a,r,h.time);
}
function cast(id,angle=null,range=null,held=0){
 const p=player;
 if(!p||state!=='playing'||p.downed||id==null||!arts[id]||panelMode||teamBag)return false;
 const k=p.kit,s=arts[id],dodge=id===16,again=secondUse(id,k);
 if(!dodge&&(!wears(id)||!ownIds().includes(id)||!p.arts.includes(id)&&!lesson))return false;
 if(!dodge&&k.wheel||!again&&k.cd[id]>1e-5||k.hard>0||p.warriorSpinTimer>0||k.travel||k.shift||k.flight&&id!==30&&!dodge)return false;
 if(k.lodged&&!again&&!dodge){showStatus('先取回长枪');return false}
 if(k.fury&&id===13){showStatus('卸甲期间无法举盾');return false}
 const manual=angle!=null||!control.auto;
 let a=angle??(dodge?moveInputAngle:null)??p.aimAngle;
 const target=targetFor(a,s.r,manual);
 if([8,32,33].includes(id)&&!target){showStatus('范围内没有目标');return false}
 if((!manual&&target&&!dodge)||[8,32,33].includes(id))a=direction(p,target);
 if(!manual&&[0,10].includes(id))a=moveInputAngle??a;
 const [name,key,max]=gauge(),def=p.isBlocking||k.stance==='守',cost=costOf(id);
 if(k[key]<cost){showStatus(name+'不足 · 需'+cost);return false}
 const plus=!again&&s.boost&&k[key]>=max&&(id===14?(k.crush||held>=1.5):held>=.3);
 resetAllWeaponHolds();cancelHold();k.contact=k.flurry=null;toggleStealth(false);p.activeCut=null;p.aimAngle=a;
 if(!again){
  if(p.classId==='warrior'&&[10,14,34].includes(id))k.loud=elapsedTime+.35;
  k.cd[id]=s.cd;k[key]-=plus?max:cost;
  if(!dodge){k.serial++;k.discount=0}
 }
 k.busy=s.dur;k.hard=dodge?.12:id===14?.36:s.ult?.23:.085;
 poseArt(id,a,s.dur);initAudio();if(p.classId==='warrior')SFX.heavySwing();else SFX.slash();
 if(dodge){
  k.root=k.counter=k.wheel=k.flight=k.echo=0;k.evade=.16;p.invuln=Math.max(p.invuln,.16);
  dash(id,a,p.classId==='warrior'?95:115,s.dur);signalLesson('dodge');return true;
 }
 if(s.ult){k.cinema=.4;k.signature=id}
 if(plus){k.flare=.44;stroke(id,castPoint(p),a,s.r,.4,91);SFX.sheathFull()}
 if(p.classId==='lancer')castSpear(id,a,range,target,again,plus);
 else if(p.classId==='warrior')warriorArt(id,a,target,again,plus,held,def);
 else assassinArt(id,a,range,target,again,held);
 signalLesson('art');return true;
}
function tickSchool(p,k,dt){
 for(const key of ['busy','hard','root','counter','fury','crush','ward','shroud','crit','twin','evade','seriesTime','cinema','flare','glide','discount','turnWindow','followTime'])if(k[key]>0)k[key]=Math.max(0,k[key]-dt);
 if(k.hold){
  k.hold.time+=dt;
  if(k.peak!=null){
   const cap=k.hold.id===14?1.5:1.2,old=k.peak;k.peak=Math.min(cap,k.hold.time);
   if(old<cap&&k.peak===cap)SFX.sheathFull();
  }
 }
 if(p.classId==='assassin'){
  refill(5*dt);
  if(k.army&&(k.army=Math.max(0,k.army-dt))===0){
   for(const c of shadows(k)){
    const target=liveFoes(c,440).sort((a,b)=>distance(c,a)-distance(c,b))[0];
    if(target)projectile(6,c,direction(c,target),distance(c,target)+45,26,.25,e=>hurtArt(e,1.6,6),1);
   }
   k.shadows=[];
  }
 }
 if(p.classId==='warrior'&&elapsedTime-(k.lastFight??0)>6&&!practicing())k.will+=Math.sign(30-k.will)*Math.min(Math.abs(30-k.will),dt*6);
 if(k.swordGuard&&(k.swordGuard=Math.max(0,k.swordGuard-dt))===0&&!k.echo)releaseWarriorDefPress();
 if(k.fort&&(k.fort=Math.max(0,k.fort-dt))===0){
  poseArt(35,p.aimAngle,.42);area(35,p,p.aimAngle,195,2.4+.45*Math.min(8,k.blocks),1.75,1);
 }
 if(k.guard&&(k.guard=Math.max(0,k.guard-dt))===0&&!k.ward)p.shieldHp=0;
 if(!k.ward&&!k.guard&&p.shieldHp>0)p.shieldHp=0;
}

function spearState(p){
 const k=p.kit;
 return {gather:k.gather,lodged:k.lodged,wheel:k.wheel,power:k.power,flight:k.flight,
  shift:k.shift?.kind,move:k.spearMove};
}
function spearButtons(){
 const k=player.kit,t=k.gather||0;
 const stamp=[k.steps,k.followTime?k.follow:null,t.toFixed(2),k.returnCD.toFixed(1),k.momentum===6,!!k.power,!!k.lodged,t===1.5,t>=.5,k.returnCD>0].join('/');
 if(k.buttonStamp===stamp)return;
 k.buttonStamp=stamp;
 btnWarriorAtk.classList.toggle('charging',t>.15&&t<1.5);
btnWarriorAtk.classList.toggle('ready-spin',t>=.85&&t<=1.1);
 btnWarriorAtk.style.setProperty('--gather',Math.min(1,t/1.5)*360+'deg');
btnWarriorAtk.querySelector('.big-char').textContent=k.lodged?'拳脚':t>=.85&&t<=1.1?(k.momentum===6?'惊龙破':'精准'):t>=.65?'贯虹':k.followTime?chains[k.follow][0]:k.power?'龙战':'六合';
 btnWarriorAtk.querySelector('.sub-char').textContent=t>.15?t.toFixed(1)+'秒':'点按/蓄力';
 btnWarriorDef.classList.remove('parrying','blocking');
btnWarriorDef.classList.toggle('cooldown',!k.steps);
btnWarriorDef.querySelector('.big-char').textContent='游身 ×'+k.steps;
btnWarriorDef.querySelector('.sub-char').textContent=k.steps===2?'随向滑步':k.returnCD.toFixed(1)+'秒';
}
// 六合枪法。每段按攻速播放，短按最多预存下一枪。招式位移、回马与闪避会取消预存。
function startSpear(){
 const k=player.kit;
 if(state!=='playing'||player.downed||panelMode||teamBag||k.gather!=null)return;
 if(k.wheel||k.flurry?.birds||k.travel||k.shift&&k.shift.kind!=='lunge'||actionLocked()&&!k.shift)return;
 initAudio();k.gather=0;k.manualAim=false;
}
function releaseSpear(){
 const p=player,k=p.kit,t=k.gather;
 k.gather=null;
 if(t==null||state!=='playing'||p.downed||teamBag||panelMode||k.wheel||k.travel||k.flurry?.birds)return;
 const request={t,angle:p.aimAngle,manual:k.manualAim||!control.auto};
 k.manualAim=false;
 if(p.fireCd>0||k.shift||k.flurry||k.contact){
  k.nextThrust=request;return;
 }
 performSpear(request);
}
function performSpear(request){
 const p=player,k=p.kit;
 k.nextThrust=null;
 toggleStealth(false);
 const a=request.manual?request.angle:spearAim(p.aimAngle),reach=148*p.reachMult;
 const interval=1/(p.fireRate*p.atkSpdMult);
 p.fireCd=interval;
 const duration=Math.min(.69,interval*.92);
 // Straight thrusts resolve on extension. Sweeps check each traversed angle.
 function windup(mode,r,m,opts,wind=.16){
  const t=mode===7?duration*.6:duration;
  spearPose(26,a,t,mode);
  k.contact={left:t*wind,hit:()=>{
   if(mode===4||mode===3)SFX.heavySwing();else SFX.slash();
   spearHit(a,r,m,mode,{...opts,posed:true,t:Math.min(.48,t*.75)});
  }};
 }
 if(k.lodged){p.fireCd*=.6;return windup(7,54,.62,{half:.92})}
if(request.t>=.65){
 const precise=request.t>=.85&&request.t<=1.1;
 signalLesson('charge');
 if(precise&&k.momentum>=6){
  k.momentum=0;k.flurry={n:6,delay:0,gap:.096,m:.6,a,first:true,finisher:true};return;
 }
 const dir=moveInputAngle==null?'still':bearing(moveInputAngle-a);
 const [label,mode,m,d,half]=({still:['定军',4,2.6,240],front:['破军',3,2.2,195],back:['回龙',5,2.1,210],side:['旋风',6,1.9,168,2.2]})[dir];
 if(precise){follow(dir==='still'?26:dir);showStatus('精准 · '+label)}
 if(dir!=='still')spearShift(dir,clampPoint(p,moveInputAngle,dir==='front'?64:42),duration*.16,()=>{});
 return windup(mode,d*p.reachMult,m*(precise?1.3:1),{edge:true,precise,half,source:label},.19);
}
if(k.followTime){
 const [name,mode,m,d,half]=chains[k.follow];k.followTime=0;
 if(k.follow===25)spearShift('lunge',clampPoint(p,a,26),duration*.16,()=>{});
 if(k.power&&k.dragon&&++k.followCount%3===0)later(.25,()=>spearHit(a,216,1.8,13,{edge:true}));
 return windup(mode,d*p.reachMult,m*(k.power?1.35:1),{edge:true,follow:true,half,source:name});
}
if(k.power){k.flurry={n:3,delay:0,gap:.09,m:.55,a,first:true};return}
const i=k.chainTime?k.chain:0,d=[148,140,145,165][i]*p.reachMult;
k.chain=(i+1)%4;k.chainTime=1.65;
if(i===1||i===2){spearPose(26,a,duration,i,d);return}
windup(i,d,i===3?1.6:.95,{edge:true,kb:i===3?145:0},i===3?.21:.16);
if(i===3)spearShift('lunge',clampPoint(p,a,25),duration*.2,()=>{});

}
function stepSpearInput(p,k,dt){
 if(p.artPose?.cut)sweepContacts(p,p.artPose);
 if(k.contact&&(k.contact.left-=dt)<=.00001){
  const impact=k.contact;k.contact=null;impact.hit();
 }
 if(state==='playing'&&k.nextThrust&&!k.contact&&!p.fireCd&&!k.shift&&!k.travel&&!k.flurry&&!actionLocked())
  performSpear(k.nextThrust);
}

function spearAim(a){
 const e=!player.kit.manualAim&&control.auto&&targetFor(a,340,false);
 return e?direction(player,e):a;
}
function spearPose(id,a,t,move,reach){
 const p=player;p.aimAngle=a;p.kit.spearMove=move;
 markPose(p,id,a,t,move,reach);
 if(isCoopLive())coopSend({type:'art_pose',id,a,t,move,reach,fromId:coop.myId});
}
function spearHit(a,r,m,mode=0,opts={}){
 const p=player,k=p.kit,weapon=getEquippedWeapon(),o=castPoint(p),half=opts.half||0;
 const z=half?sector(o,a,r,half):lane(o,at(o,a,Math.max(0,r-10)),10);
 const id=opts.id??26,t=opts.t||.32;
 if(!opts.posed)spearPose(id,a,t,mode);
 if(!opts.cut)stroke(id,o,a,r,t,100*(weapon.pole||0)+(opts.follow&&[1,2].includes(mode)?6:mode));
 hitBoxes(z);
 let tip=null,hit=false;
 for(const e of liveFoes(o,r)){
  if(state!=='playing'||!inZone(z,e,e.r)||opts.cut?.targets.has(e.uid??e))continue;
hit=true;
  opts.cut?.targets.add(e.uid??e);
  const d=distance(o,e),angle=direction(o,e);
  const sharp=opts.edge&&d>=(k.power?80:110)*p.reachMult;
  const mult=sharp?1.5:opts.edge&&d<45?.8:1;
  hurtArt(e,m*mult,id,false,opts.kb||0,angle,o,opts.source|| (mode===5?'回马枪':mode===4?'贯虹':mode===7?'拳脚':mode===12?'百鸟朝凤':
   mode===13||mode===14&&!k.power?'惊龙破':mode===14?'龙战':!opts.id?'六合枪法':undefined));
  if(opts.push&&e.hp>0)slide(e,angle,Math.max(0,124*p.reachMult-d));
  if(sharp)tip=e;
 }
 if(tip){
  SFX.parry();stroke(26,tip,a,25,.22,8);
  if(opts.cut?.rewarded)return;
  if(opts.cut)opts.cut.rewarded=true;
  if(!opts.finisher)gainSpear(opts.precise?3:1);
if(k.power)for(const i of p.slots)if(i!=null&&!arts[i].ult)k.cd[i]=Math.max(0,k.cd[i]-.25);
 }
if(opts.follow&&hit)gainSpear(1);return !!tip;
}

function spearShift(kind,end,t,finish){
 const p=player,k=p.kit;
 k.shift={kind,start:castPoint(p),end,t,left:t,finish};k.root=k.busy=t;
}
const chains={
 24:['回身贯刺',5,1.85,185],25:['踏步重刺',3,2,178],26:['穿心刺',4,2.15,200],27:['沉身上挑',2,1.9,155,.88],
 28:['拔枪重扫',6,2,160,1.9],29:['螺旋突刺',12,1.95,180],30:['落地挑枪',15,2.1,170,1],
 36:['低身扫枪',1,1.8,160,1.6],31:['龙牙',13,1.95,180],37:['逐浪',4,2.1,210],
 front:['追魂',3,1.85,176],back:['回马',5,2.3,193],side:['回风',6,1.75,158,2]
};
function follow(id){const k=player.kit;k.follow=id;k.followTime=2;k.chainTime=Math.max(k.chainTime||0,k.chain!=null?2:0)}
function preciseStep(){
 const k=player.kit;
 if(rate(k,'stepGain',1.5)){gainSpear(2);k.discount=3;stroke(29,player,0,63,.24,8);SFX.parry()}
}
function bearing(a){const d=Math.cos(a);return d>.62?'front':d<-.62?'back':'side'}
function recoilSpear(){
 const p=player,k=p.kit;
 if(state!=='playing'||p.downed||!k.steps||k.shift||k.travel||k.flight||k.hard||panelMode||teamBag)return;
 const a=moveInputAngle??p.aimAngle+Math.PI,kind=bearing(a-p.aimAngle);
 k.gather=k.nextThrust=k.contact=k.flurry=null;k.wheel=0;toggleStealth(false);
 if(k.steps===2)k.returnCD=1.8;k.steps--;k.glide=.14;k.hard=.13;
 follow(kind);stroke(24,p,a,85,.23,5);spearShift(kind,clampPoint(p,a,85),.22,()=>{});
}
function castSpear(id,a,r,target,again,plus){
 const p=player,k=p.kit,o=castPoint(p),pole=(getEquippedWeapon().pole||0)*100;
 const hit=(mode,range,mult,half=0,push=false)=>spearHit(a,range,mult,mode,{id,edge:true,half,push});
 follow(id);
 switch(id){
 case 24:{
  if(plus){k.turns=2;k.turnWindow=2}else if(again)k.turns--;
  const d=target?distance(p,target)-128:(r??130),b=d<0?a+Math.PI:a;
  dash(id,b,Math.abs(d),.16,0,()=>hit(5,164,1.2));break;
 }
 case 25:{
  let recoil=false;dash(id,a,r??165,.2,1.75,m=>{
   for(const e of m.hits)if(major(e))recoil=true;
   if(plus)projectile(id,p,a+Math.PI,200,24,.28,e=>hurtArt(e,1.75,id),pole+3);
   if(recoil)spearShift('back',clampPoint(p,a+Math.PI,65),.16,()=>{});
  });break;
 }
 case 26:k.flurry={n:plus?18:12,delay:0,gap:plus?.064:.1,m:.38,a,first:true,birds:true,tips:0,plus};break;
 case 27:hit(6,165,1.8,Math.PI,true);if(plus){later(.18,()=>hit(6,165,1.45,Math.PI));later(.4,()=>hit(15,165,1.75,Math.PI))}break;
 case 28:{
  if(again){
   const l=k.lodged;k.lodged=null;
   dash(25,direction(p,l),distance(p,l),.23,1.5,()=>{if(l.plus)hit(4,175,2)});k.travel.fetch=true;
  }else{
   const end=clampPoint(p,a,r??(target?distance(p,target):300));
   projectile(28,o,a,distance(o,end),19,.28,e=>hurtArt(e,2.2,28),pole+10);
   k.lodged={...end,plus,left:3};if(plus)later(.28,()=>area(27,end,a,108,1.3,Math.PI,pole+6));
  }break;
 }
 case 29:k.wheel=1.5;k.pulseIn=0;k.rolling=plus;if(!plus)k.root=1.5;break;
 case 30:{
  if(!again){k.flight=.78;k.airPlus=plus;k.destination=clampPoint(p,a,r??(target?distance(p,target):164));k.root=.78}
  else{k.destination=clampPoint(p,a,r??220);k.flight=.14}
  break;
 }
 case 36:
  hit(6,110,1.3,Math.PI);later(.27,()=>hit(6,155,1.7,Math.PI));if(plus)later(.52,()=>hit(15,160,2.3,1.55));break;
 case 31:k.power=7;k.followCount=0;k.dragon=plus;stroke(id,p,a,150,.5,pole+11);break;
 case 37:{
  const end=clampPoint(p,a,r??380),len=distance(p,end);
  for(let j=0;j<6;j++)later(.065*j,()=>projectile(37,o,a,len,35,.21,e=>hurtArt(e,1,37),pole+13));
  later(.54,()=>{area(37,end,a,126,2.5,Math.PI,pole+6);if(plus)projectile(37,end,a+Math.PI,len,44,.36,e=>hurtArt(e,3,id),pole+13)});
  k.steps=Math.min(2,k.steps+1);if(k.steps===2)k.returnCD=0;break;
 }
 }
}

function deflectArrow(b){
 const k=player.kit;
if(k.wheel>=1.3){
 preciseStep();const a=Math.atan2(-b.vy,-b.vx);
 projectile(25,player,a,360,15,.34,e=>hurtArt(e,1.6,29),3);
}
 stroke(29,b,0,24,.23,8);SFX.parry();
 if(isCoopGuest()&&b.arrow){
  k.blocked??=new Set();k.blocked.add(b.arrow);if(k.blocked.size>64)k.blocked.delete(k.blocked.values().next().value);
  coopSend({type:'spear_deflect',arrow:b.arrow});
 }
}
function stepSpear(p,k,dt){
for(const key of ['fade','power','chainTime'])if(k[key])k[key]=Math.max(0,k[key]-dt);
if(!k.fade&&k.momentum){k.momentum--;k.fade=1.3}
if(k.steps<2&&(k.returnCD-=dt*(k.power?1.5:1))<=0){k.steps++;k.returnCD=k.steps<2?1.8:0}
if(k.flight){
 const d=k.destination,f=Math.min(1,dt/k.flight);
 p.x+=(d.x-p.x)*f;p.y+=(d.y-p.y)*f;
 if((k.flight-=dt)<=0){
  k.flight=k.root=k.busy=0;
  const land=()=>spearHit(p.aimAngle,127,2.6,15,{id:30,half:Math.PI});
  land();if(k.airPlus)later(.17,land);addShake(5);
 }
}
 if(k.gather!=null&&!k.lodged){
  const old=k.gather;k.gather=Math.min(1.5,k.gather+dt);
  if(old<.85&&k.gather>=.85)SFX.sheathFull();
 }
 if(k.shift){
  const b=k.shift,q=Math.min(1,1-(b.left-=dt)/b.t);
  p.x=b.start.x+(b.end.x-b.start.x)*q;p.y=b.start.y+(b.end.y-b.start.y)*q;
  if(q>=1-1e-6){k.shift=null;k.busy=k.root=0;b.finish()}
 }
 if(k.lodged&&(k.lodged.left-=dt)<=0&&!k.shift){
  stroke(28,k.lodged,direction(k.lodged,p),distance(p,k.lodged),.28,100*getEquippedWeapon().pole+10);k.lodged=null;
 }
 if(k.wheel>0){
  k.wheel=Math.max(0,k.wheel-dt);
if((k.pulseIn-=dt)<=0&&k.wheel){k.pulseIn+=.3;spearHit(p.aimAngle,82,.45,6,{id:29,half:Math.PI})}
if(!k.wheel&&k.rolling)spearHit(p.aimAngle,229,2,4,{id:29,edge:true});
 }
 const f=k.flurry;
 if(f){
if((f.delay-=dt)<=0){
 const a=f.first?f.a:mouse.active||moveInputAngle!=null?p.aimAngle:spearAim(p.aimAngle);
 f.first=false;f.delay+=f.gap;
 const last=f.finisher&&f.n===1;
 const tip=spearHit(a,(f.birds?165:k.power?160:155)*p.reachMult,last?2.4:f.m*(1+(f.tips||0)*.045),f.birds?12:last?13:14,{t:f.n===1?.36:.155,edge:true,finisher:f.finisher});
 if(f.birds)f.tips=tip?f.tips+1:0;
 if(!--f.n){k.flurry=null;if(f.plus)later(.08,()=>spearHit(a,240,2.6,4,{edge:true}))}
  }
 }
 stepSpearInput(p,k,dt);
 spearButtons();
}


// Record the swept tip in world space independently of the two facing sprites.
function makeSweep(a,move,r){
 const half=move===1?1.52:.55;
 const turn=(Math.cos(a)<0?-1:1)*(move===1?1:-1);
 return {a,move,r,half,turn,passed:0,history:[],targets:new Set()};
}
function sweepTime(pose){
 const phase=1-pose.left/pose.dur;
 const u=Math.max(0,Math.min(1,(phase-.17)/.43));
 return {phase,u:u*u*(3-2*u)};
}
function sweepAngle(cut,u){
 return cut.a+cut.turn*cut.half*(2*u-1);
}
function sweepPoint(o,cut,u){
 const a=sweepAngle(cut,u);
 return {x:o.x+Math.cos(a)*cut.r,y:o.y-39+Math.sin(a)*cut.r};
}
function sweepContacts(p,pose){
 const cut=pose.cut,{u}=sweepTime(pose);
 if(u<=cut.passed)return;
 if(!cut.passed)SFX.slash();
 const a=sweepAngle(cut,(u+cut.passed)*.5),half=cut.half*(u-cut.passed);
 cut.passed=u;
 spearHit(a,cut.r,cut.move===1?1.1:1.2,cut.move,{edge:true,posed:true,half,cut});
}
function recordSweep(unit,pose){
 const cut=pose.cut,{phase,u}=sweepTime(pose);

 if(phase>=.17&&phase<=.78){
  const history=cut.history,prior=history.at(-1);
  if(!prior||prior.u<u){
   const count=1+Math.ceil((u-(prior?.u||0))*cut.half*40);
   for(let n=1;n<=count;n++){
    const t=n/count,v=(prior?.u||0)*(1-t)+u*t;
    const x=(prior?.x??unit.x)*(1-t)+unit.x*t,y=(prior?.y??unit.y)*(1-t)+unit.y*t;
    const at=(prior?.phase??.17)*(1-t)+Math.min(.60,phase)*t;
    history.push({u:v,x,y,phase:at,tip:sweepPoint({x,y},cut,v)});
   }
  }
 }

}
function paintSweep(unit){
 const pose=unit?.artPose,cut=pose?.cut;
 if(!cut||!cut.history.length||unit.downed)return;
 const {phase}=sweepTime(pose),list=cut.history.filter(h=>phase-h.phase<.205);
 if(list.length<2)return;
 const w=getItemDef(unit.weaponId||unit.equippedWeaponId)||spears[0];
 const c=w.star>1?w.vfx:'#a5ecff';
 const last=list.at(-1);
 const fade=Math.min(1,(.805-phase)*6);
 if(fade<=0)return;
 ctx.save();
 // The outer edge ends at the exact sampled tip. Each past point keeps
 // its own world origin even as the player turns, runs or stops.
 const width=cut.move===1?19:15;
 const density=effectDensity();
 function ribbon(offset,size,tint,alpha,from=0,to=1){
  const l=Math.floor((list.length-1)*from),end=Math.floor((list.length-1)*to);
  if(l===end)return;
  ctx.beginPath();
  for(let pass=0;pass<2;pass++){
   for(let j=l;j<=end;j++){
    const i=pass?end+l-j:j,pt=list[i],f=(i-l)/(end-l);
    const env=Math.min(1,(.205+pt.phase-phase)*12);
    const d=(offset+size*pass)*Math.pow(Math.sin(Math.PI*f),.6)*(.32+.68*f)*env;
    const z=d/cut.r;
    ctx.lineTo(Math.round(pt.tip.x+(pt.x-pt.tip.x)*z),Math.round(pt.tip.y+(pt.y-39-pt.tip.y)*z));
   }
  }
  ctx.closePath();ctx.globalAlpha=fade*alpha;ctx.fillStyle=tint;ctx.fill();
 }
 ribbon(0,width*1.65,'#222036',.53);
 ribbon(0,width*1.27,'#315979',.91);
 ribbon(0,width,c,1);
 ribbon(1,width*.48,'#fffde7',1);
 ribbon(width*1.65,4,c,.88,.13,.98);
 ribbon(width*2.05,2.6,'#fff6cd',.85,.28,.93);
 if(w.star>=4)ribbon(width*2.4,4,w.star===5?'#ffd98d':c,.8,.19,.97);
 ctx.globalAlpha=fade;
 const {dot}=inkBrush(ctx,1.6);
 for(let j=1;j<list.length;j+=Math.max(1,Math.round(4/density))){
  const pt=list[j],a=sweepAngle(cut,pt.u);
  const d=(.16+.75*Math.abs(Math.sin(pt.u*57)))*width*1.8;
  dot(pt.tip.x-d*Math.cos(a),pt.tip.y-d*Math.sin(a),j%2?c:'#fff4d0',w.star===5?2.4:1.2);
 }
 if(phase<=.60)starGlint(ctx,last.tip.x,last.tip.y,6+(w.star>=4?5:1),c);
 ctx.restore();
}

// One pixel of the atlas is one local pixel, independent of aim, reach or combo.
const POLE_LENGTH=151,POLE_HEIGHT=13;
function poleImage(g,i,tail){
 const sheet=ASSET_IMGS.poles;
 if(isAssetReady(sheet))g.drawImage(sheet,0,i*POLE_HEIGHT,POLE_LENGTH,POLE_HEIGHT,-tail,-6,POLE_LENGTH,POLE_HEIGHT);
}
function flyingPole(g,i,x,castAngle){
 g.save();g.translate(x,0);
 if(castAngle!=null){
  const a=castAngle;
  // Undo the ground plane's horizontal stretch in the rotated cast frame.
  g.rotate(-a);g.scale(1/aspectX(),1);g.rotate(Math.atan2(Math.sin(a),Math.cos(a)*aspectX()));
 }
 poleImage(g,i,POLE_LENGTH);g.restore();
}
// Local forward and rear hand positions from the foot anchor.
const spearGrips=[
 [-17,-38],[-12,-43],[-14,-38],[-5,-39],[-10,-35],[-10,-38],
 [25,-33,-16,-30],[30,-30,-12,-28],[21,-37,-16,-35],
 [62,-43,-12,-33],[47,-8,-12,-33],[46,-90,-25,-40],
 [18,-35,-8,-39],[39,-42,-8,-36],[44,-48,21,-43],
 [71,-44,37,-42],[9,-91,1,-91],[53,-84,3,-49],
 [68,-58,45,-55],[55,-9,-6,-41],[23,-4,-13,-36],
 [33,-42,10,-44],[42,-92,-14,-51],[61,-61,-2,-41]
];
const poleAngles=spearGrips.map(([x,y,rx,ry],i)=>i<6?
 [3.007,3.032,3.032,3.022,3.007,2.992][i]:Math.atan2(y-ry,x-rx));
const poleTails=[45,45,45,45,45,45,77,79,79,89,86,98,
 85,74,62,51,67,77,53,81,75,64,79,70];
// Like bodyActions, hold each drawing for multiple slots on a 24-slot clock.
// The first extension coincides with the contact time of each thrust.
// [first tick, drawing, step, lift]. Strike ticks 4, 4..14, 4..14 and 5.
const spearKeys={
 0:[[0,12,-6],[2,13,-3],[3,14,2],[4,15,10],[9,9,6],[12,14,4],[16,13,1],[20,6,0]],
 1:[[0,8,-2],[2,16,-4],[4,17,-2],[7,23,1],[9,18,6],[11,19,8],[14,20,5],[17,10,1],[20,7,-1],[22,6,0]],
 2:[[0,7,-1],[2,10,-3],[4,20,-5],[7,19,-1],[9,21,4],[11,18,7],[13,17,6],[15,22,4],[18,11,1],[21,8,0]],
 3:[[0,12,-8],[3,13,-4],[4,23,4,6],[5,15,13],[11,18,8],[14,9,4],[18,13,1],[21,6,0]],
 4:[[0,12,-9],[1,14,-2],[2,15,14,3],[10,18,10],[14,9,6],[17,21,1],[21,7,-1]],
 5:[[0,15,10],[8,9,6],[12,14,3],[16,13,-2],[20,6,0]],
 6:[[0,16,-4],[3,17,-1],[6,18,7],[9,19,5],[12,20,0],[15,10,-2],[18,21,0],[21,11,-2]],
 7:[[0,8,-2],[3,9,5],[10,13,2],[16,8,0],[21,6,0]],
 9:[[0,7,0],[4,11,-2],[8,22,0],[12,16,0],[18,11,0],[22,6,0]],
 10:[[0,16,-4],[2,17,-2],[4,18,9],[11,9,5],[16,21,2],[21,7,0]],
 12:[[0,15,6],[7,14,4],[11,13,-1],[15,12,-3],[20,8,0]],
 13:[[0,15,12],[8,9,6],[13,21,3],[17,13,1],[21,6,0]],
 14:[[0,18,7],[7,14,2],[12,13,-2],[19,8,0]],
 15:[[0,19,7],[5,20,3],[11,10,0],[16,7,-2],[21,6,0]]
};
function sampleSpear(move,q){
 const keys=spearKeys[move]||spearKeys[0],tick=Math.min(23,Math.floor(q*24));
 let n=keys.length-1;
 while(n&&tick<keys[n][0])n--;
 const [,frame,dx,lift=0]=keys[n];
 return [frame,dx,lift,poleAngles[frame]];
}
function drawPoleFighter(g,frame,i,a,bare,charge=0,boost=false,sneak=false,returning=false){
 const running=frame<6,img=running?ASSET_IMGS.stride:ASSET_IMGS.spearwork;
 if(!isAssetReady(img))return;
 const sx=frame%6*224,sy=running?(sneak?144:0):Math.floor((frame-6)/6)*144;
 const [fx,fy,rx,ry]=spearGrips[frame];
 const px=returning?rx:fx,py=returning?ry:fy+(running&&sneak?8:0);
 const tail=returning?45:poleTails[frame],end=POLE_LENGTH-tail;
 const armed=!bare&&isAssetReady(ASSET_IMGS.poles);
 if(!running&&!returning)a=poleAngles[frame];
 g.drawImage(img,sx,sy,224,144,-112,-144,224,144);
 if(!armed)return;
 g.save();g.translate(px,py);g.rotate(a);

 poleImage(g,i,tail);

 // The tassel is tied to the ferrule, and follows the pose rather than a timer.
 const flip=Math.cos(a)<0?-1:1;
 g.save();g.translate(end-33,0);g.scale(1,flip);
 const tuft=(color,points)=>{
  g.fillStyle=color;g.beginPath();
  for(let j=0;j<points.length;j+=2)g.lineTo(points[j],points[j+1]);
  g.closePath();g.fill();
 };
 tuft('#591625',[3,-2,2,3,-9,12,-6,7,-20,12,-15,7,-24,8,-15,3,-21,0,-9,1,-3,-3]);
 tuft('#b52229',[2,-1,0,2,-7,8,-5,5,-15,10,-12,5,-20,7,-13,3,-17,1,-8,2,-3,-2]);
 tuft('#f04537',[1,0,-9,6,-6,3,-15,5,-10,3,-3,0]);
 g.fillStyle='#ce8e50';g.fillRect(0,-2,2,4);g.restore();

 if(charge>.1||boost){
  const f=boost?1:charge/1.5,c=charge>=1.5?'#ffe887':boost?'#ff8032':'#77e8f2';
  const {line:L}=inkBrush(g,1.4),tm=Math.floor(elapsedTime*24);
  for(let n=0;n<12;n++){
   const d=(n*19+tm*7)%Math.max(1,Math.floor(end)),s=n%2?1:-1,h=(end-d)*.24*s;
   L(d,h,d+10,h*.71,n%3?c:'#fff7cd',f>.6?2:1);
  }
  starGlint(g,end,0,7+12*f+3*Math.sin(tm),c);
 }
 g.restore();
 const glove=(x,y)=>g.drawImage(img,sx+112+x-3,sy+144+y-3,7,7,x-3,y-3,7,7);
 glove(px,py);
 if(rx!=null&&!returning)glove(rx,ry);
}
function lancerStride(u,free){
 const {x,y}=u,now=elapsedTime;
 const last=lastPose.get(u)||{x,y,time:now,step:0,walk:-1,carry:0,ready:0};
 const dt=Math.max(0,Math.min(.08,now-last.time));
 advanceFootwork(last,x,y,true);
 last.time=now;lastPose.set(u,last);
 const walking=last.walk>now;
 if(!free){
  last.carry=0;
  last.ready=now+.14;
 }else if(walking&&now>=last.ready)last.carry=Math.min(1,last.carry+dt/.17);
 else last.carry=Math.max(0,last.carry-dt/.17);
 return last;
}
function drawLancer(u,r,forced){
 if(!isAssetReady(ASSET_IMGS.spearwork))return false;
 const {x,y}=u,k=u===player?spearState(u):u.spear||{},pose=u.artPose;
 const i=getItemDef(u.weaponId||u.equippedWeaponId)?.pole||0;
 const dead=u.hp<=0||u.downed||forced===4;
 const q=pose?movePhase(pose):0;
 const move=pose?.move??({24:5,25:3,26:12,27:6,28:10,29:6,30:15,31:9,36:6,37:13})[pose?.id]??0;
 const holding=k.gather>=.25&&!k.lodged&&(!pose||q>.78&&k.gather>.14);
 const side=pose?.side??u.faceDir??1;
 const size=r/16.5;
 const free=!pose&&!holding&&!k.flight&&!k.wheel&&!k.shift&&!forced&&!dead;
 const last=lancerStride(u,free),walking=last.walk>elapsedTime;
 const canRun=walking&&isAssetReady(ASSET_IMGS.stride);
 let frame=u.isStealth?7:6,offset=0,lift=Math.round(Math.sin(elapsedTime*3.2));
 let angle=poleAngles[frame],returning=false;
 if(k.lodged?.left<=2.8){
  ctx.save();ctx.translate(k.lodged.x,k.lodged.y);ctx.scale(1/aspectX(),1);
  ctx.rotate(1.43);poleImage(ctx,i,POLE_LENGTH);ctx.restore();
 }
 if(free){
  // The hand draws back, tips the point over the shoulder, then trails it.
  const carry=Math.round(last.carry*3);
  if(canRun){
   const foot=Math.floor(last.step)%6;
   frame=footCycles[2][foot];lift=u.isStealth?0:footLifts[foot];
   angle=carry===3?poleAngles[frame]:[-.18,-1.12,-2.27][carry];
 }else if(carry){
  frame=carry===1?7:8;lift=0;angle=[0,-.7,-1.94,-2.87][carry];returning=true;
  }
 }
 if(pose&&pose.id!==16){
  [frame,offset,lift,angle]=sampleSpear(move,q);

 }
 if(holding){
  frame=12;angle=poleAngles[frame];offset=-7;lift=0;
 }
 if(k.wheel)[frame,offset,lift,angle]=sampleSpear(6,(2-k.wheel)*2%1);
 if(k.shift==='back'||pose?.id===16||forced===1){
  frame=q<.68?8:7;lift=[0,7,12,10,5,0][Math.min(5,Math.floor(q*6))];angle=poleAngles[frame];
 }else if(k.shift==='side'||k.shift==='fetch'){frame=3;lift=7;angle=3.02}
 if(k.flight){
  const f=1-k.flight/.78;
  [frame,offset,lift,angle]=sampleSpear(9,f);lift=[0,36,65,81,85,78,61,32,0][Math.min(8,Math.floor(f*9))];
 }
 if(frame<6&&!isAssetReady(ASSET_IMGS.stride))frame=7;
 const sweep=pose?.cut&&!holding&&!k.shift&&!k.flight&&!dead&&!forced;
 if(sweep)recordSweep(u,pose);
 ctx.save();ctx.imageSmoothingEnabled=false;ctx.translate(Math.round(x),Math.round(y+r*.89));
 if(bambooView()){
  ctx.fillStyle='#1e2a205e';ctx.beginPath();ctx.ellipse(-r*.65,0,r*1.92,r*.52,-.09,0,Math.PI*2);ctx.fill();
  standUpright(x,y+r*.89);ctx.scale(1.10,1.10);
 }
 ctx.fillStyle='#1d161569';ctx.beginPath();ctx.ellipse(0,-2,r*1.32,r*.34,0,0,7);ctx.fill();
 if(u.hitFlash>0||u.hurtEnd>elapsedTime)ctx.filter='brightness(1.48)';
 ctx.scale(side/aspectX(),1);ctx.translate(offset,-lift);
 if(dead){ctx.translate(34,-10);ctx.rotate(-1.48)}
 ctx.scale(size,size);

 drawPoleFighter(ctx,frame,i,angle,dead||!!k.lodged,holding?k.gather:0,k.power,free&&u.isStealth,returning);
 ctx.restore();return true;
}



function spearMeter(k){
 ctx.fillStyle=lacquer;ctx.fillRect(-30,23,60,9);
 for(let i=0;i<6;i++){
  ctx.fillStyle=k.momentum>i?k.momentum===6?'#ffce60':'#a4e2ea':'#604742';ctx.fillRect(-28+10*i,25,8,5);
 }
 const t=k.gather||0;
 if(t>.1||k.power||k.fade){
  ctx.fillStyle=t>0?'#fff0ad':k.power?'#ff5b37':brass;
  ctx.fillRect(-29,33,58*(t?t/1.5:k.power?k.power/7:k.fade/8),2);
 }
 if(k.momentum===6||k.power)seal(ctx,40,27,k.power?'战':'破',brass,12);
}
// Pixel art on an offscreen grid. Frames are cached by weapon, action and phase.
// The same atlas is used by the manual, local strikes and remote strikes.
const lanceAtlas=new Map();
function starGlint(g,x,y,d,c){
 const {line:L}=inkBrush(g,1.5);
 for(let j=0;j<8;j++){
  const a=j*Math.PI/4,s=d*(j%2?.45:1);
  L(x,y,x+s*Math.cos(a),y+s*Math.sin(a),c,2);
  L(x,y,x+s*.76*Math.cos(a),y+s*.76*Math.sin(a),'#fffbe3');
 }
}
function inkFrame(id,m,pole,frame){
 const key=[id,m,pole,frame,settings.vfxQuality].join('/');
 let c=lanceAtlas.get(key);
 if(c)return c;
 c=document.createElement('canvas');c.width=c.height=224;
 const g=c.getContext('2d');g.translate(112,112);
 const w=spears[pole]||spears[0],f=frame/23;
 const dark='#222039',white='#fffbe5';
 const skill=({24:'#66ead6',25:'#ff9650',27:'#ffce69',28:'#84deff',29:'#6aecc9',30:'#d6eeff',31:'#ffa435'})[id];
 const col=m===12?'#ff8656':m===13?'#ffe270':m===14?'#ffbd50':m===4?'#75eaff':skill||(w.star===1?'#a8ddeb':w.vfx);
 const acc=w.star===5&&pole===12?'#ffce65':m===4?'#4289ba':skill?'#b24b38':'#39738d';
 const ease=x=>1-(1-Math.min(1,Math.max(0,x)))**3;
 const head=ease(f*3.7+.21),tail=ease((f-.35)*1.4);
 const polygon=(pts,tint,alpha=1)=>{
  g.globalAlpha=alpha;g.fillStyle=tint;g.beginPath();
  for(let j=0;j<pts.length;j+=2)g.lineTo(pts[j],pts[j+1]);
  g.closePath();g.fill();g.globalAlpha=1;
 };
 function streak(x,y,u,v,b,tint,alpha=1){
  const a=Math.atan2(v-y,u-x),p=Math.cos(a)*b,h=Math.sin(a)*b;
  const xx=x*.29+u*.71,yy=y*.29+v*.71;
  polygon([x,y,xx-h,yy+p,u,v,xx+h,yy-p],tint,alpha);
 }
 const arc=m===6||m===15||m===7;
 if(arc){
  const spin=m===6||m===15,start=spin?-Math.PI*.92:-.92;
  const travel=spin?Math.PI*2:1.84;
  function arcBrush(start,end,r,depth,tint,alpha=1){
   if(end<=start)return;
   const front=[],back=[];
   for(let i=0;i<=48;i++){
    const u=i/48,b=start+(end-start)*u;
    const outer=r-(1-u)*(1-u)*12,inner=outer-depth*Math.pow(Math.sin(Math.PI*u),.78)*(u*.6+.58);
    front.push(outer*Math.cos(b),outer*Math.sin(b));
    back.unshift(inner*Math.cos(b),inner*Math.sin(b));
   }
   polygon(front.concat(back),tint,alpha);
  }
  const end=Math.min(1,.19+f*1.64),from=Math.max(0,end-.74+tail*.42);
  const a=start+travel*from,b=start+travel*end;
  const draw=(lo,hi,rad,d,c,alpha)=>travel>0?arcBrush(lo,hi,rad,d,c,alpha):arcBrush(hi,lo,rad,d,c,alpha);
  draw(a,b,100,36,dark,.34);
  draw(a,b,100,24,acc,.88);
  draw(a,b,99,17,col);
  draw(a,b,96,8,white);
  draw(a+travel*.025,b,77,5,col,.88);
  draw(a+travel*.13,b,68,3,white,.76);

  draw(a-travel*.1,b-travel*.08,103,2,white,.96);
  if(spin){
   draw(a+3.14,b+3.14,91,12,col,.87);
   draw(a+3.14,b+3.14,89,5,white);
  }
  for(let n=0;n<14;n++){
   const theta=a+(b-a)*n/14,d=55+n*19%43;
   streak(d*Math.cos(theta),d*Math.sin(theta),(d+3)*Math.cos(theta+.15),(d+3)*Math.sin(theta+.15),1.1,n%2?white:col);
  }
 }else if(m===11||m===8){
  for(let j=0;j<16;j++){
   const a=j*Math.PI/8,d=(.35+.64*head)*(j%2?65:98);
   streak(Math.cos(a)*d*tail,Math.sin(a)*d*tail,d*Math.cos(a),d*Math.sin(a),j%2?4:7,j%3?col:white);
  }
 }else{
  const lead=100*head,x=50+40*tail,big=m===4||m===13||m===3;
  const width=big?6:m>=12?3:4;
  const shift=m===12?Math.sin(frame*.47)*4:0;
  const blade=(b,h,c,alpha=1)=>{
   const mid=lead-(lead-x)*.32;
   polygon([x,shift,mid-7,shift-b*.64,mid-13,shift-h,lead-6,shift-b*.45,lead,shift,
    lead-10,shift+b*.51,mid-7,shift+h,mid,shift+b*.57],c,alpha);
  };
  blade(width*1.4,width*1.78,dark,.53);
  blade(width*1.13,width*1.52,acc,.98);
  blade(width*.82,width*1.27,col);
  blade(width*.34,width*.75,white);
  for(const s of [-1,1]){
   const y=s*width;
   streak(x-9,y*.82,lead-11,y*.35,1.5,white);
   streak(x-3,y*1.45,lead-18,y*.83,1.15,col);
   if(m!==7){
    for(let j=0;j<4;j++){
     const at=lead-(6+(23*j+frame*3)%49),yy=s*(width+2+j*1.7)*Math.sin(f*2.7);
     streak(at-12+j*2,yy+s*j,at,yy,1,j%2?col:white,.86);
    }
   }
   if(big||m===12){
    streak(x-12,y*2.2,lead-8,y*.16,2,col,.87);
    streak(x,y*1.93,lead-11,y*.4,.9,white);
    streak(lead-7,0,lead-25,y*1.85,1.6,col);
   }
  }
  if(m===4||m===5||m===13)for(let j=0;j<2;j++){
   for(let l=0;l<38;l++){
    const u=l/38,xx=x+(lead-x)*u,y=(j?1:-1)*Math.sin(u*8-6*f)*13*(1-u);
    g.fillStyle=j?white:col;g.fillRect(Math.round(xx),Math.round(y),3,2);
   }
  }
  if(m===12||m===14)for(const s of [-1,1])streak(x-12,0,lead-6,s*12,2,s>0?white:col,.75);
 }
 if(w.star>=3||skill||m===4){
  const n=Math.ceil((w.star===5?30:w.star===4?16:8)*effectDensity());
  for(let j=0;j<n;j++){
   const u=(j*.618+f*.57)%1,b=arc?m===6?u*6.28:m===2?u-.5:u*2.95-1.48:0;
   const x=arc?Math.cos(b)*(73+j*13%26):u*88+6;
   const y=arc?Math.sin(b)*(73+j*13%26):Math.sin(j*6.7)*Math.sin(u*3.14)*(12+f*23);
   const dy=pole===8?-8:pole===9?4:pole===10?-11:pole===11?Math.sin(j+f*4)*10:Math.sin(j*3.6+f*5)*8;
   if(w.star>=4)streak(x-10,y+dy,x,y,1.6,col);
   if(w.star===5){
    const d=pole===12?dy*2:Math.cos(j+f*8)*8;
    streak(x-21,y+d,x-6,y+dy,2,pole===12?'#ffae42':'#41afd9');
   }
   g.fillStyle=j%2?col:white;g.fillRect(Math.round(x),Math.round(y),2,2);
  }
 }
 if(lanceAtlas.size>=192)lanceAtlas.delete(lanceAtlas.keys().next().value);
 lanceAtlas.set(key,c);return c;
}
function spearInk(g,id,r,q,v,castAngle=null){
 const m=v%100,pole=Math.floor(v/100),frame=Math.max(0,Math.min(23,q*24|0)),f=frame/23;
 g.save();g.imageSmoothingEnabled=false;
 g.globalAlpha*=Math.min(1,(1-q)*3.4);
 if(m===8){
  starGlint(g,0,0,10+r*(1-f),'#ffb446');
  const {line:L}=inkBrush(g,1.5);
  for(let j=0;j<9;j++){
   const a=j*2.4,d=r*(.4+f)*(1+.43*Math.sin(j*7));
   L(Math.cos(a)*d*.65,Math.sin(a)*d*.65,Math.cos(a)*d,Math.sin(a)*d,j%2?'#e68c38':'#fff0b5',2);
  }
 }else if(m===10){
  const d=r*Math.min(1,f*1.6);
  g.drawImage(inkFrame(id,0,pole,frame),-d*.12,-d*.68,d*1.12,d*1.36);
  if(f<.625||castAngle==null)flyingPole(g,pole,d,castAngle);
 }else{
  g.drawImage(inkFrame(id,m,pole,frame),-r*1.12,-r*1.12,r*2.24,r*2.24);
 }
 g.restore();
}
function spearDemo(g,id,q){
 const sweep=[27,29,30,36].includes(id),x=sweep?0:-95+([24,25].includes(id)?q*100:0);
 const m=({24:5,25:3,26:12,27:6,28:10,29:6,30:15,31:9,36:6,37:13})[id];
 const [frame,dx,dy,a]=sampleSpear(m,id===26?q*3%1:q);
 g.save();g.translate(x+dx,32-dy-(id===30?Math.sin(q*Math.PI)*62:0));g.scale(.8,.8);
 drawPoleFighter(g,frame,0,a,id===28&&q>.4);g.restore();
 g.translate(x,-14);motif(g,id,sweep?92:165,q,id===31?11:m);
}

function stepMoves(dt){
 const p=player,k=p.kit;
 for(const u of [p,...allies.values()])if(u.artPose&&(u.artPose.left-=dt)<=0)u.artPose=null;
 strokes=strokes.filter(f=>(f.left-=dt)>0);
 for(let i=0;i<arts.length;i++)k.cd[i]=Math.max(0,k.cd[i]-dt);
 for(const e of enemies){
  if(e.mountainSlow>0)e.mountainSlow-=dt;
  if(e.pin>0){e.pin-=dt;e.vx=e.vy=0}
 }
 if(p.downed){
  if(!k.inactive){clearMoves(true);p.kit.inactive=true}
  return;
 }
 k.inactive=false;
tickSchool(p,k,dt);
 if(k.travel)stepTravel(k,dt);
 if(p.classId==='lancer')stepSpear(p,k,dt);
 stepShots(k,dt);
 for(const c of shadows(k)){c.left-=dt;if(c.artPose&&(c.artPose.left-=dt)<=0)c.artPose=null}
k.shadows=shadows(k);
 if(k.echo>0){
  if((k.echo-=dt)<=.00001)echoStrike(p.aimAngle);
  else {p.isBlocking=true;p.blockTime=Math.max(p.blockTime,2.5-k.echo)}
 }
 k.fields=k.fields.filter(f=>(f.left-=dt)>0);
 for(const f of k.fields)for(const e of liveFoes(f,f.r))if(!major(e)&&(e.mountainSlow||0)<.1)ailment(e,'slow',.26);
 const jobs=k.tasks;k.tasks=[];
 for(const task of jobs){
  if(state!=='playing')break;
  if((task.time-=dt)<=.00001)task.fn();else k.tasks.push(task);
 }
}


// 24 个采样时刻，手与刀沿用同一个握点。跳跃高度只改变精灵，不改变碰撞。
const postures=[
 [6,7,20,20,12,12,14,16,18],[18,7,8,11,12,13,16,18],[7,8,9,11,12,14,15,16,18],
 [20,6,8,11,12,15,17],[18,6,7,9,14,14,16,18],[18,6,7,20,17,18],
 [6,20,12,14,20,9,13,20,11,14,20,9,12,16,18],[18,7,6,6,6,6,6,18],
 [6,8,9,9,11,14,14,15,16,17],[6,7,19,19,19,7,18],[19,20,20,20,11,12,16],
 [8,9,11,12,14,15,14,13,12,11,9,8,18],[6,8,9,9,14,15,16,18],[18,19,19,19,19,19,14,16],
 [6,7,8,8,9,9,9,9,11,12,14,15,17],[7,9,11,12,14,15,17,18],[18,6,20,20,20,17,18]
];
postures[32]=[18,6,20,20,11,12,14,17];
postures[33]=[7,7,7,6,20,9,11,12,14,15,16,18];
postures[34]=[18,8,9,9,11,14,15,16,17];
postures[35]=[18,7,19,19,19,9,11,12,14,18];
const movePhase=p=>Math.min(23,Math.max(0,Math.floor(24*(1-p.left/p.dur))))/23;
function moveCell(p){
 const seq=postures[p.id],q=movePhase(p);
 return seq[Math.min(seq.length-1,Math.floor((p.id===15?q*4%1:q)*seq.length))];
}
function poseShift(p){
 const t=movePhase(p),s=Math.sin(t*Math.PI),id=p.id;
 const lift=id===8?s*3:id===6?s*12:id===16?-9*s:0;
 ctx.translate([0,3,10,16].includes(id)?s*6:0,-lift);
 ctx.rotate(s*([0,10,16].includes(id)?.24:[8,14].includes(id)?-.15:.035));

}
// Pixel brush shared by HUD icons, catalogue demos and in-world casts.
function inkBrush(g,grid=2){
 const dot=(x,y,c,n=1)=>{g.fillStyle=c;g.fillRect(Math.round(x/grid)*grid,Math.round(y/grid)*grid,n*grid,n*grid)};
 const line=(x,y,u,v,c,n=1)=>{
  const count=Math.ceil(Math.max(Math.abs(x-u),Math.abs(y-v))/grid)||1;
  for(let i=0;i<=count;i++)dot(x+(u-x)*i/count,y+(v-y)*i/count,c,n);
 };
 const ring=(x,y,r,c,h=1,n=1,start=0,len=Math.PI*2)=>{
  const count=Math.ceil(Math.abs(r*len)/grid);
  for(let i=0;i<=count;i++){const a=start+len*i/(count||1);dot(x+Math.cos(a)*r,y+Math.sin(a)*r*h,c,n)}
 };
 return {dot,line,ring};
}
function motif(g,id,r,q,v=0,tint=null){
 if((id>=24&&id<=31||id>=36)&&id!==37)return spearInk(g,id,r,q,Number.isInteger(v)&&v>=0&&v<1400?v:0);
 const {line:L,dot:D,ring:R}=inkBrush(g,settings.vfxQuality==='low'?3:settings.vfxQuality==='medium'?2.3:r>110?1.9:1.5);
 const c=arts[id].color,w='#fff6cc',b=tint||(['#544170','#95394c','#315780','#571f74','#8c183f','#4e438b','#3c155f','#2c6c84'][id]||'#904527');
 const f=Math.max(0,Math.min(23,Math.floor(q*24)))/23,h=Math.sin(f*Math.PI),pi=Math.PI;
 const ray=(x,y,a,len,col,n=1)=>L(x,y,x+Math.cos(a)*len,y+Math.sin(a)*len,col,n);
 const burst=(n,d=r)=>{for(let i=0;i<Math.ceil(n*effectDensity());i++){
  const a=i*2.4+.2*f,u=d*(.1+.86*f)*(1-.21*Math.cos(77*i));
  D(Math.cos(a)*u,Math.sin(a)*u-7*h,i%3?c:w,i%3?1:2);
 }};
 const crescent=(a,d,k)=>{
  for(let i=0;i<75;i++){
   const u=i/75,angle=a+(u-.5)*k,x=d*Math.cos(angle),y=d*Math.sin(angle);
   const size=Math.sin(pi*u)*(.07+.08*h)*r;
   ray(x,y,angle,-size,b,1);ray(x,y,angle,-size*.72,c);D(x,y,w);
  }
 };
 g.save();
if(id===32||id===33){
 const d=r*Math.min(1,f*3.6);
 for(let i=-2;i<=2;i++){L(0,i*6,d,i*2,i===0?w:i%2?c:b,i%2?3:1)}
 if(id===33){for(let i=0;i<6;i++)R(r,0,70*h,'#ef5454',1,2,.5*f+i,1.1);L(r-35,-49,r+33,44,w,3)}
 else {L(d-14,-23,d+16,25,c,4);L(d-15,21,d+19,-19,w,2)}
 }else if(id===34||id===35){
 if(id===34){
  for(let j=0;j<13;j++){const a=j*2.4;ray(0,0,a,f*r,b,4);ray(1,1,a,f*r,c)}
  burst(32);
 }else{
  for(let j=-3;j<=3;j++){const x=12*Math.abs(j);L(55-x,j*23,55-x,j*23-55*h,'#6e4726',5);L(55-x,j*23,55-x,j*23-55*h,'#ffe196',2)}
  crescent(0,r*f,3.1);
 }
 }else if(id===37){
  if(v%100===6){burst(55);crescent(f*5,r,4.7)}
  else for(let j=0;j<46;j++){
   const t=Math.max(0,Math.min(1,f*1.65)-j*.016),x=t*r,y=23*Math.sin(t*13);
   L(x,y-7,x,y+8,'#4b85ad',4);L(x,y-6,x,y+4,'#c9f8ff',3);D(x,y-8,w,2);
   if(!j){L(x-22,y-22,x+8,y,w,3);L(x-5,y+5,x+17,y+8,w,3);D(x,y-3,'#a8292a',2)}
  }
 }else
 if(id===0||id===10||id===16){
  for(let i=-3;i<=3;i++){
   const x=(1-(1-f)**2)*r,y=i*5;
   L(x-r*(.15+.23*Math.abs(Math.cos(i*5))),y,x,y+(id===16?10:0),i%2?c:b,i===0?2:1);
  }
  if(id===10){R((1-(1-f)**2)*r,0,32,c,1,2,-1.3,2.6);R((1-(1-f)**2)*r+5,0,32,w,1,1,-1.3,2.6)}
  if(id===0)for(let i=0;i<3;i++)crescent(-.15+i*.15,r*(1-(1-f)**2),.16);
 }else if(id===1){
  L(f*r-42,0,f*r,0,b,2);L(f*r-28,0,f*r,0,c);D(f*r,0,w,2);
 }else if(id===2||id===11){
if(id===2){crescent((f-.5)*(v?-1:1),r,2.12)}
  else{g.translate(f*r-12,0);for(let i=0;i<3;i++)R(-42-i*5,0,54,c,1,2,-.54,1.08);L(-49,0,9,0,w,2)}
 }else if(id===3){
  if(v===3)crescent(-.7+f*1.4,r,1.9);
  else if(v===2){L(-36,-50,39,6,'#ca3031',3);L(-30,1,21,-52,w,2);burst(18)}
  else{for(let i=0;i<4;i++)R(0,-i*9,26,c,.35,1,i+f*8,4);L(-7,-54,1,3,w,2)}
 }else if(id===4){
  for(let i=0;i<(v?1:Math.ceil(29*effectDensity()));i++){
   const x=r*Math.sin(i*12.2)*.94,y=r*Math.cos(i*2.3)*Math.sqrt(1-(x/r)**2);
   const d=(1-(f*(v?1:8)+i*.32)%1)*88;
   L(x+14,y-d-38,x,y-d,b,3);L(x+11,y-d-33,x,y-d,c,2);L(x+5,y-d-14,x,y-d,w);
   L(x+4,y-d-30,x+19,y-d-23,w);
  }
 }else if(id===5||id===7){
  for(let i=0;i<4;i++)R(0,-24,16+i*9+f*11,c,.76,1,(i%2?1:-1)*f*5+i,2.5);
  burst(20,66);
 }else if(id===6){
  if(v){
   for(let i=-2;i<=2;i++)L(0,6*i,r,i*3,i===0?w:i%2?c:'#db4449',2);
   for(let i=0;i<24;i++)D(r*i/24,Math.sin(i*25)*f*36,w,2);
  }else{for(let i=0;i<3;i++)crescent(i*2*pi/3+f*3,r,1.65)}
 }else if(id===8){
  const end=r*Math.min(1,2*f,2-2*f);
  for(let u=0;u<end;u+=12){R(u,0,7,b,.56,2);L(u-4,-3,u+5,-3,c)}
  L(end-5,-5,end+15,0,w,2);L(end+15,0,end-5,8,c,2);
 }else if(id===9||id===12){
  if(v){
   for(let i=0;i<12;i++){
    const a=i*2.4;ray(0,0,a,r*f,b,2);ray(0,0,a+.025,r*f,c);
   }burst(30);
  }else if(id===12){
   for(let i=0;i<8;i++){
    const a=i*pi/4;
    const x=Math.cos(a)*(r-12),y=Math.sin(a)*(r-12);
    g.save();g.translate(x,y);g.rotate(a);
    for(let n=-1;n<=1;n++){
     if((i>>(n+1))&1){L(n*5,-15,n*5,-4,c);L(n*5,4,n*5,15,c)}
     else L(n*5,-15,n*5,15,w);
    }
    g.restore();
    R(0,0,r-31,c,1,1,a+.2,.39);
   }
   L(0,0,0,-65,'#302224',5);L(0,-2,0,-48,c,3);L(0,-1,0,-48,w);
   L(-13,-47,13,-47,b,3);L(-12,-49,12,-49,c);L(1,-50,1,-64,b,2);D(0,-68,w,3);
  }else{R(0,-12,r,c,1,2,pi,pi);R(0,-10,r,w,.31,1)}
 }else if(id===13){
  if(v)for(let i=0;i<v;i++)crescent((f-.5)*.8,r*(.95-i*.11),1.85);
  else{L(0,-55,19,-15,c,3);L(19,-15,0,5,w,3)}
 }else if(id===14){
  if(!v){crescent((f-.5)*.76,r,1.1);L(0,-54,r*f,0,w,3)}
  else for(let i=0;i<15*f;i++){
   const x=i*r/15,y=14*Math.sin(i*41);
   L(x,y,x+r/15,14*Math.sin((i+1)*41),'#482e25',5);L(x,y,x+r/15,14*Math.sin((i+1)*41),c,2);
   ray(x,y,i%2?1:-1,28,b,2);
  }
 }else if(id===15){
  for(let i=0;i<15;i++){const x=Math.cos(i*7)*49;L(x,0,x+7,-r*h*(1+i%3*.23),i%3?c:w)}
 }
 g.restore();
}
function paintGroundArts(){
 for(const f of strokes){
  if(f.id!==12||f.variant)continue;
  ctx.save();ctx.translate(f.x,f.y);ctx.globalAlpha=.8*Math.min(1,f.left*4);
  motif(ctx,12,f.r,1-f.left/f.t);ctx.restore();
 }
}
function paintMoves(){
 const k=player.kit;
 paintSweep(player);
 if(isCoopLive())for(const ally of allies.values())paintSweep(ally);
 for(const c of shadows(k)){
  if(distance(player,c)<15&&!c.artPose)continue;
  ctx.save();ctx.globalAlpha=.49;
  fighter({...player,x:c.x,y:c.y,artPose:c.artPose,activeCut:null,isSheathed:false,faceDir:c.artPose?Math.sign(Math.cos(c.artPose.a)):player.faceDir},player.classId,player.r);ctx.restore();
 }
 for(const f of strokes){
  if(f.id===12&&!f.variant||f.id===26&&[1,2].includes(f.variant%100))continue;
  ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.a);
  ctx.globalAlpha=Math.min(1,f.left/f.t*5)*(f.id===12?.66:1);
  if(f.id>=24&&f.id<=31||f.id===36){
   // Align the stroke plane to the grip, retaining the cast origin and angle.
   const lift=f.variant%100===8?19:([0,3,4,5,12,13].includes(f.variant%100)?34:39);ctx.translate(-lift*Math.sin(f.a),-lift*Math.cos(f.a));
  }
  if(f.id===28&&f.variant%100===10)spearInk(ctx,f.id,f.r,1-f.left/f.t,f.variant,f.a);
else if(f.variant===91){
 const {line,dot}=inkBrush(ctx);
 for(let i=0;i<22;i++){const q=f.left/f.t,a=i*2.4,x=Math.cos(a)*50,y=Math.sin(a)*22-65*(1-q);
 line(x,y,x-6,y+19,'#f6ad43',2);dot(x,y,'#fffddd',2)}
}
  else motif(ctx,f.id,f.r,1-f.left/f.t,f.variant);
  ctx.restore();
 }
 if(k.guard||k.fury||k.echo||k.fort||k.peak!=null){
  const {line,ring}=inkBrush(ctx,1.6);
  if(k.guard)ring(player.x,player.y-15,42,'#e9c56b',1,1,3.2,3);
  const n=k.echo?k.absorb:0;
  for(let i=0;i<n;i++)line(player.x+24+i*6,player.y-65,player.x+27+i*6,player.y-78,'#fff0b2',2);
  if(k.fury)for(let i=0;i<9;i++){
   const x=player.x+Math.sin(i*8)*24,y=player.y-58*((elapsedTime*1.7+i*.23)%1);
   line(x,y,x-2,y+9,'#ff9755',2);
  }
 }


 if(player.classId!=='lancer'&&aimDrag&&aimDrag.a!=null){
  const a=aimDrag,col=a.cancel?'#e9684e':'#ffe6a6';
  const end=clampPoint(player,a.a,a.range??arts[a.id].r);
  ctx.save();ctx.translate(end.x,end.y);ctx.rotate(a.a);
  const pen=inkBrush(ctx,1.6);
  for(const sign of [-1,1]){
    pen.line(-9,sign*6,0,0,lacquer,3);
    pen.line(-9,sign*6,0,0,col,2);
  }
  ctx.restore();
 }
}
function drawStove(x,y){
 const t=Math.floor(elapsedTime*16);
 ctx.save();ctx.translate(x,y);ctx.scale(1/aspectX(),1);
 const pal=['#231c22','#362626','#55342c','#74472f','#965d36','#c78a4b','#f7bb64','#ffe390','#933022','#eb4c1a','#fd9226','#ffe788'];
 const rect=(x,y,w,h,i)=>{ctx.fillStyle=pal[i]||i;ctx.fillRect(Math.round(x),Math.round(y),w,h)};
 const oval=(y,w,h,c)=>{ctx.fillStyle=pal[c]||c;ctx.beginPath();ctx.ellipse(0,y,w,h,0,0,7);ctx.fill()};
 for(let z=0;z<7;z++)oval(0,102-z*10,45-z*4,'#fb65120d');
 oval(6,69,22,'#1b0d12aa');
 const {line,dot,ring}=inkBrush(ctx,1.7);
 for(const s of [-1,1]){
  ctx.save();ctx.scale(s,1);ctx.translate(104,-20);
  rect(1,23,79,7,'#210f14aa');
  for(let i of [8,61]){
   rect(i,-48,8,75,0);rect(i+1,-47,5,70,2);rect(i+2,-47,2,70,4);
   rect(i-3,16,14,10,0);rect(i-2,16,12,3,4);rect(i-1,20,10,3,2);
  }
  for(const Y of [-36,-10,6]){
   rect(2,Y,74,8,0);rect(3,Y+1,71,4,3);rect(4,Y+1,70,1,5);
  }
  for(let i=0;i<4;i++){
   ctx.save();ctx.translate(17+14*i,6);ctx.rotate(.08*(i-2));
   let h=[58,70,66,54][i];rect(-3,-h,8,h,0);rect(-2,-h,3,h-9,'#999690');rect(1,-h,2,h-9,'#635f5a');
   rect(-2,-h+7,1,h-24,'#f4ebcc');rect(0,-h-3,2,5,'#ebe3db');
   rect(-6,-12,14,4,0);rect(-5,-12,12,2,5);rect(-2,-7,6,15,1);rect(0,-6,2,13,8);
   rect(-3,8,7,3,4);ctx.restore()
  }
  ctx.restore();
 }
 prop(5,135,68,58,52);
 ctx.save();ctx.translate(-128,61);
 oval(6,40,11,'#180b1288');
 rect(-21,-22,42,33,0);rect(-19,-21,38,27,2);
 for(let i=-17;i<=17;i+=3)rect(i,-18,2,23,3+(Math.sin(i)>0?1:0));
 rect(-22,-3,44,4,'#26242a');rect(-22,-4,43,1,'#88858a');
 for(let k=0;k<14;k++){let d=18-Math.round(7*Math.sin(k*.23));rect(-d,-32+k,d*2,1,'#373136');rect(-d+3,-32+k,4,1,'#625554')}
 for(let k=0;k<10;k++)rect(-36+k*2,-41+k,60-k*2,1,'#29262e');
 rect(-37,-43,61,5,'#736f66');rect(-37,-43,61,2,'#d9b385');
 rect(-7,-46,33,3,3);rect(-11,-52,11,10,0);rect(-10,-51,9,4,4);ctx.restore();
 for(const s of [-1,1]){
  ctx.save();ctx.scale(s,1);
  rect(19,-25,16,40,0);rect(23,-19,9,32,3);rect(24,-19,3,32,5);
  for(let h of [-13,6,12]){rect(18,h,18,4,0);rect(19,h,16,2,5)}
  ring(46,-48,15,pal[0],1.18,5);ring(46,-48,15,pal[4],1.18,3);ring(46,-48,15,pal[6],1.18,1,-2,2);
  rect(41,-72,18,8,1);rect(43,-71,14,3,5);
  ctx.restore();
 }
 for(let i=0;i<36;i++){
  const h=-68+i*1.6,r=Math.round(32+17*Math.sin(i*.092));
  for(const [k,c] of [[1,0],[.95,2],[.85,3],[.74,1],[.7,2],[.5,3]])rect(-r*k,h,2*Math.ceil(r*k),2,c);
  if(i%3===0)rect(-r+8,h,6,2,5);
 }
 for(const [h,r] of [[-23,44],[-16,37],[-64,45],[-73,42]]){
  oval(h,r+2,10,0);oval(h-2,r,9,3);oval(h-4,r-1,9,5);oval(h-5,r-3,8,2);
 }
 oval(-78,36,7,8);oval(-78,31,6,10);
 for(const s of [-1,1]){
  ctx.save();ctx.scale(s,1);
  for(let j=0;j<3;j++){
   const u=23+7*j;
   line(u,-47,u+4,-42,pal[5],2);line(u+4,-42,u,-36,pal[4],2);
  }
  rect(20,-31,18,3,4);rect(19,-55,18,2,5);rect(26,-49,3,2,7);
  ctx.restore()
 }
 for(let i=0;i<8;i++){
  let width=14+Math.min(7,i*2);
  rect(-width,-52+i*4,width*2,4,0);rect(-width+3,-51+i*4,width*2-6,4,4);
  rect(-width+5,-50+i*4,width*2-10,4,1);
 }
 oval(-26,15,4,8);
 for(let i=-12;i<=12;i+=3){
  const u=Math.floor(Math.abs(Math.cos(i+t*.5))*11);rect(i,-33-u,3,8+u,9);rect(i,-30-u/2,3,5+u/2,10);
 }
 for(let i=-12;i<=12;i+=6){rect(i,-43,3,21,1);rect(i,-41,1,18,5)}
 rect(-22,-22,45,3,0);rect(-18,-22,36,1,6);
 for(let i=-13;i<=13;i++){
  const u=Math.max(0,1-Math.abs(i/14)),h=Math.round(6+u*(22+Math.sin(i*.7+t*.67)*10+Math.cos(i*.31-t*.73)*7));
  for(let j=0;j<h;j+=2)rect(i*2+Math.sin(j*.23+t*.6)*j*.09,-77-j,3,3,j<.32*h?11:j<.63*h?10:j<.91*h?9:8);
  if(i%2){const d=(t*3+i*19+500)%52;rect(i*3+Math.sin(i+t*.14)*6,-79-d,2,3,d>32?9:11)}
 }
 ctx.restore();
}

const el=id=>document.getElementById(id);
// 听风别院 (独立分区 + 走廊相连). The painted ground, solids and facility anchors share one coordinate system.
const YARD_W=1680, YARD_H=945;
const manor={scale:1.34,aspect:1.53};
const yx=n=>n*manor.scale/manor.aspect, yy=n=>n*manor.scale;
const houses=[
 ['gate','山门 · 出征',840,186,62,118],['book','藏经阁',1336,336,134,128],
 ['smith','铸剑坊',286,696,566,122],['inn','客栈 · 联机',1372,742,560,132],
 ['home','居所',840,728,868,96],['range','演武场',286,294,128,0]
];
const yardZones=[
 ['山门',670,128,1010,252],['演武场',98,210,476,392],['藏经阁',1228,258,1564,404],
 ['铸剑坊',106,642,448,796],['客栈',1218,678,1588,852],['居所',758,690,922,756],
 ['中庭',650,398,1030,602]
];
function currentYardZone(){
 if(!atHome()||!player)return '';
 const px=player.x/yx(1),py=player.y/yy(1);
 const z=yardZones.find(([,x0,y0,x1,y1])=>px>=x0&&px<=x1&&py>=y0&&py<=y1);
 return z?z[0]:'连廊';
}
const atHome=()=>!!dungeon?.yard;
const practicing=()=>atHome()&&player.x>=yx(98)&&player.x<=yx(476)&&player.y>=yy(210)&&player.y<=yy(392);
const yardZoom=()=>Math.max(viewW/yy(YARD_W),viewH/yy(YARD_H),Math.max(viewW/1120,viewH/700)/(settings.yardScale||1.25));
let practice=null,rally=null,fromSmith=false,departing=false;
function yardFocus(){
 const z=yardZoom(),vw=viewW/(2*z*manor.aspect),vh=viewH/(2*z);
 return {x:Math.max(vw,Math.min(yx(YARD_W)-vw,player.x)),y:Math.max(vh,Math.min(yy(YARD_H)-vh,player.y-20))};
}
function enterYard(slot){
endLesson();
 hideAllOverlays();hydratePlayerFromSlot(slot);cancelControls();clearMoves();
 practice=null;departing=false;clearRally();
 elapsedTime=0;currentFloor=1;currentMountainIdx=0;camera.shake=0;
 const solids=[
  [0,0,1680,132],[872,132,808,44],[0,132,808,44],[0,176,676,48],[1004,176,676,72],
  [464,224,212,24],[876,248,804,16],[1344,264,336,68],[876,264,356,88],[0,224,104,160],
  [464,248,340,136],[876,352,332,40],[1556,332,124,64],[304,384,500,20],[876,392,208,12],
  [1260,396,420,48],[912,404,72,52],[1024,404,60,64],[304,404,352,64],[1148,444,532,36],
  [0,384,252,136],[1144,480,536,40],[572,520,84,76],[1024,520,656,76],[0,520,524,128],
  [876,596,804,88],[440,648,84,36],[572,596,232,100],[876,684,348,12],[916,696,308,8],
  [1084,704,140,8],[0,648,260,68],[572,696,192,36],[1352,684,328,60],[440,732,324,16],
  [440,748,636,12],[244,728,56,36],[0,716,112,72],[332,744,80,44],[440,760,784,28],
  [1300,784,64,52],[1456,788,68,52],[1580,744,100,100],[0,788,1224,56],[0,844,1680,100]
 ];
 const room={id:0,type:'spawn',state:'safe',name:'听风别院',visited:true,peeked:true,cleared:true,
 x:0,y:0,w:yx(YARD_W),h:yy(YARD_H),cx:yx(YARD_W/2),cy:yy(YARD_H/2),fogAlpha:0,remainingToSpawn:0,
 obstacles:solids.map(([x,y,w,h])=>({shape:'rect',kind:'wall',x:yx(x),y:yy(y),w:yx(w),h:yy(h)}))};
 dungeon={yard:true,trip:'yard',mountainIdx:0,floorNum:1,rooms:[room],corridors:[],currentRoomId:0,lockedRoomId:null};
 const sp=({P1:[826,722],P2:[854,722],P3:[796,724],P4:[884,724]})[coop.myId]||[826,722];
 player.x=yx(sp[0]);player.y=yy(sp[1]);player.hp=player.maxHp;
 Object.assign(camera,yardFocus());player.isQinggong=true;
 enemies=[];drops=[];bullets=[];enemyBullets=[];particles=[];spawnTelegraphs=[];floatTexts=[];vfx=[];afterimages=[];
 stealthTarget=activeInteractable=statusNote=bossIntroState=executionState=stealthKillState=null;
 hitPauseUntil=bannerTimer=0;waveBanner.classList.remove('show');
document.body.classList.add('manor');
 returnHome();sendPlayerStateNow();
if(!slot.lessonSeen&&!isCoopLive()){
 slot.lessonSeen=true;persistActiveSlot();inviteLesson();
}
}
function returnHome(){
 hideAllOverlays();state='playing';cancelControls();syncClassControls();updateHUD();
yardHUD();
 updateInteractables(dungeon.rooms[0]);lastTime=performance.now();
}
function leaveHome(){
endLesson();
 persistActiveSlot();teardownCoop();cancelControls();clearMoves();practice=null;dungeon=null;player=null;
 hideAllOverlays();state='start';startOverlay.classList.remove('hidden');syncClassControls();
}
function useHouse(id){
 if(!atHome()||state!=='playing'||rally||departing||panelMode||teamBag)return;
 initAudio();cancelControls();persistActiveSlot();
 if(id==='gate'){
  if(isCoopGuest())return showStatus('由房主选择山峰，等候出征邀请');
  openMountains(saveSlots[activeSlotIdx]);
 }else if(id==='inn')openCoopLobbyForSlot();
 else if(id==='book')openBook();
 else if(id==='smith')openForgeModal();
 else if(id==='home')openEquipModal('playing');
}
function nearHouse(){
 const h=houses.find(([,name,x,y,label,r])=>r&&distance(player,{x:yx(x),y:yy(y)})<r);
 activeInteractable=h?{house:h[0]}:null;
 btnInteract.classList.toggle('hidden',!h);
 if(h)setHudText(btnInteract,(h[0]==='home'?'整理行囊':h[1])+` [${keyLabel(control.binds.interact)}]`);
}
function canopy(){
 if(!isAssetReady(ASSET_IMGS.canopy))return;
 ctx.save();ctx.imageSmoothingEnabled=false;
 ctx.drawImage(ASSET_IMGS.canopy,yx(724),yy(54),yx(502),yy(346));
 for(let i=0;i<18;i++){
  const f=(elapsedTime*.18+i*.31)%1,x=yx(180+((i*211)%1320)+28*Math.sin(i+4*f)),y=yy(120+f*680);
  ctx.fillStyle=i%3?'#7da468':'#d99a4a';ctx.globalAlpha=Math.min(.8,(1-f)*5)*Math.min(1,f*5);
  ctx.fillRect(x,y,4,3);ctx.fillRect(x+2,y-2,3,2);
 }
 ctx.restore();
}
function drawYard(){
 upright.length=0;
 ctx.save();ctx.imageSmoothingEnabled=false;
 if(isAssetReady(ASSET_IMGS.tingfeng))ctx.drawImage(ASSET_IMGS.tingfeng,0,0,yx(YARD_W),yy(YARD_H));
 ctx.scale(1/manor.aspect,1);
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='24px '+FONT_JH;
 for(const [id,name,x,y,label] of houses){
if(id==='range'&&practice)continue;
  const w=Math.ceil(ctx.measureText(name).width/2)+22,hot=activeInteractable?.house===id;
  ctx.save();ctx.translate(yy(x),yy(label));
  ctx.fillStyle='#1a130ffc';ctx.fillRect(-w-4,-25,w*2+8,50);
  ctx.strokeStyle=hot?'#ffde85':'#b98b52';ctx.lineWidth=2;ctx.strokeRect(-w,-21,2*w,42);
  if(hot||id==='gate'){ctx.fillStyle='#732e20';ctx.fillRect(-w+3,-18,w*2-6,36)}
  ctx.fillStyle='#ffe4ab';for(const off of [-w+7,w-11])ctx.fillRect(off,-2,4,4);
  ctx.fillText(name,0,0);ctx.restore();
 }
 ctx.restore();
}
function newRecord(){
 return {start:null,time:0,total:0,best:0,hits:0,crit:0,peak:0,window:[],rolling:0,source:'待出招'};
}
function woodPractice(){
 if(!!practice===practicing())return;
 if(!practice){
  practice={...newRecord(),free:false,full:false};
  practice.mode=0;
  enemies=[[176,238,18],[242,234,18],[134,324,18],[408,234,15]].map(([x,y,r],i)=>({uid:'wood'+i,dummy:true,x:yx(x),y:yy(y),r,
   roomId:0,type:'wood',hp:1e8,maxHp:1e8,alerted:true,vx:0,vy:0,hitFlash:0}));
 }else{
endLesson();
  const k=player.kit;
  enemies=[];practice=null;clearMoves();resetAllWeaponHolds();
  player.kit.cd[16]=k.cd[16];player.kit.returnCD=k.returnCD;player.activeCut=null;
player.kit.steps=k.steps;
  player.invuln=0;player.hp=player.maxHp;bullets=[];enemyBullets=[];afterimages=[];vfx=[];
 }
}
function practiceTick(dt){
if(lesson?.done)endLesson();
 woodPractice();if(!practice)return;
 const k=player.kit;
 if(practice.free)for(const i of player.slots)if(i!=null)k.cd[i]=0;
 if(practice.full){
refill(gauge()[2]);k.fade=8;
 }
 if(practice.mode===3)stepAutomaton(dt);
 for(const e of enemies)e.hitFlash=Math.max(0,e.hitFlash-dt);
 const r=practice;
 if(r.start!==null){
  r.time=elapsedTime-r.start;
  while(r.window.length&&elapsedTime-r.window[0].t>=3)r.rolling-=r.window.shift().n;
 }
}
function hitWood(e,dmg,crit,opts){
 if(!practice||!practicing()||!enemies.includes(e))return false;
signalLesson('hit');
 if(practice.mode===2)dmg=Math.max(1,Math.round(dmg*.7));
 const r=practice;r.start??=elapsedTime;r.total+=dmg;r.hits++;r.crit+=+crit;r.best=Math.max(dmg,r.best);
 r.rolling+=dmg;r.window.push({n:dmg,t:elapsedTime});r.peak=Math.max(r.peak,r.rolling/3);
 const id=opts?.art??player.artPose?.id;
 r.source=opts?.source??(id!=null&&arts[id]?arts[id].name:'普攻');
 e.hitFlash=.12;addFloatText(e.x,e.y-45,(crit?'暴 ':'')+dmg,crit?'#ffcf64':'#fff2ce',crit?22:18);
 addParticles(e.x,e.y-18,'#ffcf84',5,96);SFX.hit();return false;
}
function yardHUD(){
 const visible=atHome()&&state==='playing'&&!teamBag&&!panelMode;
 document.body.classList.toggle('manor',atHome());
 el('yardNav').hidden=!visible||!!practice;
 el('record').hidden=!visible||!practice;
el('train').hidden=!visible||!!lesson;
 if(!visible)return;
 const r=practice;
 const zName=currentYardZone();
 setHudText(roomTitle,r?'听风别院 · 演武场':(isCoopGuest()?'房主的听风别院':'听风别院')+(zName?' · '+zName:''));
 setHudText(roomSub,coop.roomCode&&coop.role?'房号 '+coop.roomCode+' · '+coop.myId+' · '+getCoopPlayerCount()+'/4':r?'个人记录 · 近三秒秒伤':'靠近后按 E 或点交互 · M 导览');
 el('depart').hidden=isCoopGuest();
 if(!r)return;
 setHudText(el('targetMode'),['木人阵','单桩','铁甲 · 减伤30%','机关 · 反击'][r.mode]+'  ›');
 setHudText(el('score'),(r.rolling/3).toFixed(1));
 setHudText(el('detail'),'峰值 '+r.peak.toFixed(1)+'　最高 '+r.best+'\n累计 '+r.total+'　'+r.time.toFixed(1)+' 秒\n暴击 '+Math.round(100*r.crit/(r.hits||1))+'%　'+r.source);
 for(const [id,name] of [['free','技能无冷却'],['full','无限资源']]){
  setHudText(el(id),name+'　'+(r[id]?'开':'关'));el(id).classList.toggle('on',r[id]);
 }
}
el('guide').onclick=floorPlan;
el('depart').onclick=()=>useHouse('gate');
el('inn').onclick=()=>useHouse('inn');
el('resetDps').onclick=()=>{if(practice)Object.assign(practice,newRecord())};
el('free').onclick=()=>{if(practice)practice.free=!practice.free};
el('full').onclick=()=>{
 if(!practice)return;
 if(!(practice.full=!practice.full)){
player.kit.will=30;player.kit.momentum=0;player.kit.breath=100;
 }
};


// Room-wide consent is bound to one invitation and the current roster.
let invitation=0;
function clearRally(){
 rally=null;el('rally').hidden=true;
}
function quitRally(){
 if(!rally)return;
 coopSend({type:'yard_cancel',token:rally.token});
 clearRally();
}
function showRally(){
 const r=rally;el('rally').hidden=false;
 setHudText(el('goal'),MOUNTAINS[r.idx].name+' · '+r.count+'/'+r.size+' 已准备');
 el('ready').disabled=r.accepted;setHudText(el('ready'),r.accepted?'等候队友':'准备出征');
}
function askParty(idx){
 pruneStaleCoopPeers();
 if(coop.conns.size===0)return enterMountainStage(idx,null,true);
 if(rally||departing)return;
 rally={idx,token:++invitation,count:1,size:1+coop.conns.size,votes:new Set(),accepted:true};
 coopSend({type:'yard_call',idx,token:rally.token,size:rally.size});showRally();
}
el('ready').onclick=()=>{
 if(!rally||rally.accepted||!isCoopGuest())return;
 rally.accepted=true;coopSend({type:'yard_ready',token:rally.token});showRally();
};
el('standDown').onclick=quitRally;
function yardMessage(m,sender){
 if(!m?.type?.startsWith('yard_'))return false;
 if(!atHome()||departing)return true;
 if(m.type==='yard_call'&&isCoopGuest()&&MOUNTAINS[m.idx]){
  returnHome();rally={idx:m.idx,token:m.token,count:1,size:m.size,accepted:false};showRally();
 }
 if(!rally||m.token!==rally.token)return true;
 if(m.type==='yard_cancel'){
  if(isCoopHost())quitRally();else clearRally();
  showStatus('已取消出征');return true;
 }
 if(m.type==='yard_count'&&isCoopGuest()){rally.count=m.count;showRally()}
 if(m.type==='yard_ready'&&isCoopHost()&&coop.conns.has(sender)){
  rally.votes.add(sender);rally.count=1+rally.votes.size;showRally();
  coopSend({type:'yard_count',token:m.token,count:rally.count});
  if(rally.votes.size===coop.conns.size)enterMountainStage(rally.idx,null,true);
 }
 return true;
}


// Anchored practice targets. The automaton can trigger defensive reactions but never takes HP.
el('targetMode').onclick=()=>{
 if(!practice)return;
 const mode=practice.mode=(practice.mode+1)%4;
 if(mode===0)enemies=practice.group;
 else if(mode===1){practice.group=enemies;enemies=[enemies[1]]}
 practice.beat=1.8;practice.zone=null;
 Object.assign(practice,newRecord());
};
function stepAutomaton(dt){
 const r=practice,e=enemies[0];
 r.beat-=dt;
 if(r.beat<=.64&&!r.zone)r.zone=sector(e,direction(e,player),132,1.03);
 if(r.beat<=0){
  const z=r.zone;r.zone=null;r.beat=2.4;
  if(inZone(z,player)&&practicing())hurtPlayer(1,e.x,e.y,e,'training');
 }
}
function showTargets(){
 if(!practice)return;
 if(practice.zone){
  edgeZone(practice.zone,'#e93f1c',1,.3);
  edgeZone({...practice.zone,r:132*(1-practice.beat/.64)},'#ffcf71',1,.15);
 }
 for(const e of enemies){
  if(practice.mode&&practice.mode!==1){
   ctx.save();ctx.translate(e.x,e.y-31);ctx.scale(1/manor.aspect,1);
   const c=practice.mode===2?'#8da5ae':'#bb482b';
   for(let n=0;n<3;n++){
    ctx.fillStyle='#271c17';ctx.fillRect(-17+n*2,n*9,34-n*4,12);
    ctx.fillStyle=c;ctx.fillRect(-15+n*2,n*9+2,30-n*4,7);
    ctx.fillStyle='#efce8c';ctx.fillRect(-12+n*2,n*9+3,3,3);
   }
   ctx.restore();
  }
  if(e.hitFlash>0)starGlint(ctx,e.x,e.y-22,13*e.hitFlash/.12,'#ffcc74');
 }
}
function yardPlan(g,w,h){
 const s=Math.min(w/YARD_W,h/YARD_H)*zoom;
 g.translate(w/2+panX,h/2+panY);g.scale(s,s);g.translate(-YARD_W/2,-YARD_H/2);
 if(isAssetReady(ASSET_IMGS.tingfeng))g.drawImage(ASSET_IMGS.tingfeng,0,0);
if(isAssetReady(ASSET_IMGS.canopy))g.drawImage(ASSET_IMGS.canopy,724,54);
 g.textBaseline='middle';g.textAlign='center';g.font='40px '+FONT_JH;
 for(const [,label,x,y,top] of houses){
  const pad=g.measureText(label).width/2+22;
  g.fillStyle='#231911ed';g.fillRect(x-pad,top-34,pad*2,68);
  g.strokeStyle='#bf9656';g.lineWidth=3;g.strokeRect(x-pad,top-34,pad*2,68);
  g.fillStyle='#ffe4b3';g.fillText(label,x,top);
 }
 for(const a of [...allies.values(),player]){
  g.beginPath();g.arc(a.x/yx(1),a.y/yy(1),20,0,7);
  g.fillStyle=a===player?'#ec4423':'#63edd5';g.fill();g.strokeStyle='#fff4c9';g.lineWidth=6;g.stroke();
 }
}


const shell=document.createElement('div');
shell.id='scrollPane';shell.hidden=true;document.body.append(shell);
let panelMode='',selectedArt=0,readPage=0,tip='',panelOrigin='';
function openPane(mode,title,info,html){
 if(!panelMode){
cancelHold();
  panelOrigin=state;resetAllWeaponHolds();aimDrag=null;el("cancelArt").hidden=true;
  for(const key in keys)keys[key]=false;
  joyMove.active=false;joyMove.id=null;layoutJoysticks();
 }
 panelMode=mode;shell.hidden=false;shell.dataset.mode=mode;
 shell.innerHTML=`<section class="folio"><header><h2>${title}</h2><span id="bookInfo">${info}</span><button id="shut" aria-label="关闭">×</button></header>${html}<div id="notice" role="status">${tip}</div></section>`;
 el('shut').onclick=closePane;tip='';
}
function closePane(){
 if(!panelMode)return;
 panelMode='';shell.hidden=true;shell.innerHTML='';lastTime=performance.now();
 if(state==='map')refreshMapTopBar();
 if(state==='playing'){syncClassControls();updateHUD()}
}
function say(msg){if(el('notice'))el('notice').textContent=msg;else showStatus(msg)}
function calm(){
 return !!player&&!player.downed&&(state==='map'||atHome()&&state==='playing'||(state==='playing'&&dungeon?.lockedRoomId==null&&!enemies.some(e=>e.roomId===dungeon.currentRoomId&&e.alerted&&e.hp>0)&&!player.kit.busy));
}
function openBook(id=ownIds()[0]){
 if(!calm()){showStatus('脱离战斗后可参悟武学');return}
 selectedArt=id;readPage=0;book();
}
let lesson=null;
const starter=()=>ownIds()[0];
const guides={
 assassin:'普攻回6影息，背刺增伤35%并回10。每秒回复5。蓄满0.8秒消耗25穿行，极限闪避留影并回16。残影模仿斩击，命中回2。',
 warrior:'普攻转攻势，举盾转守势。格挡回12战意，完美格挡回35、自动反击并刷新剩余冷却最长的普通技。满150时长按0.3秒强化，力劈需满蓄。',
 lancer:'距离不足45伤害八成，110起枪尖伤害一倍半。枪尖积势，技能后2秒内普攻变招。六势长按技能0.3秒强化，或精准蓄力打出惊龙破。'
};
function inviteLesson(){
 openPane('lesson','初入江湖',CLASSES[player.classId].name+' · 演武场',`<section class="primer"><h3>拜师习武</h3>
 <p>在演武场命中木人、蓄力出招、闪避和施放武学。完成后习得「${arts[starter()].name}」，可在藏经阁调整。</p>
 <p>${guides[player.classId]}</p><p>本次教学可试用本职全部武学。离开演武场即恢复原有配置。</p>
 <div class="tabs"><button class="verm" id="joinLesson">入场演练</button><button id="skipLesson">自行探索</button></div></section>`);
 el('joinLesson').onclick=startLesson;el('skipLesson').onclick=closePane;
}
function startLesson(){
 closePane();lesson={original:player.slots.slice(),steps:new Set()};
 player.x=yx(262);player.y=yy(271);player.aimAngle=0;
 woodPractice();practice.free=practice.full=true;player.slots=ownIds().slice(0,4);clearMoves();refill(gauge()[2]);
 showDeck(true);Object.assign(camera,yardFocus());signalLesson();
}
function signalLesson(key){
 if(!lesson)return;
 if(lesson.done)return;if(['hit','charge','dodge','art'].includes(key))lesson.steps.add(key);
 const stages=[['hit','点按普攻命中木人'],['charge','长按普攻蓄满后松开'],['dodge','按空格或点击闪避'],['art','按 Z 或点按技能出招']];
 const goal=stages.find(([k])=>!lesson.steps.has(k));
 if(!goal){
  const id=starter();if(!player.arts.includes(id))player.arts.push(id);
  if(!lesson.original.includes(id)){
   const pos=lesson.original.indexOf(null);if(pos>=0)lesson.original[pos]=id;
  }
  saveSlots[activeSlotIdx].trained=true;persistActiveSlot();SFX.upgrade();
  showBanner('出师 · '+arts[id].name,2);lesson.done=true;return;
 }
 el('taskText').textContent='演武 '+(lesson.steps.size+1)+'/4　'+goal[1];el('taskStrip').hidden=false;
}
function endLesson(){
 if(!lesson)return;
 player.slots=lesson.original;lesson=null;el('taskStrip').hidden=true;
 if(practice){practice.free=practice.full=false}
 clearMoves();resetAllWeaponHolds();showDeck(true);
}
el('train').onclick=()=>lesson?endLesson():inviteLesson();
el('stopLesson').onclick=endLesson;
function book(){
 if(!calm())return closePane();
 const p=player,id=selectedArt,s=arts[id],slot=p.slots.indexOf(id),owned=p.arts.includes(id),trial=!!lesson;
 const locked=s.ult&&!saveSlots[activeSlotIdx]?.clearedMountains?.includes(0)&&!owned&&!trial;
 const alt=ownIds().find(n=>n!==id&&arts[n].ult);
 const details=s.ult?'与「'+arts[alt].name+'」同价。通关第一山后可分别参悟，两门绝技仅能装备一门。':guides[p.classId];
 openPane('book','藏经阁',`${CLASSES[p.classId].name}　${trial?'演武试用':'铜币 '+p.copper+'　已习 '+p.arts.length+'/10'}`,`
 <div class="spread"><div class="shelf">${ownIds().map(i=>`<button class="leaf ${i===id?'picked':''} ${arts[i].ult?'supreme':''}" data-art="${i}">${icon(i)}<span>${arts[i].name}<small>${p.slots.includes(i)?'已装 '+skillKeys[p.slots.indexOf(i)]:p.arts.includes(i)?'已习':trial?'试用':(arts[i].ult?'绝技 · ':'')+arts[i].price+' 铜'}</small></span></button>`).join('')}</div>
 <div class="study"><div class="illustration"><canvas width="380" height="206" id="showMove"></canvas><div><h3>${s.name}</h3><small>${s.cd} 秒　${s.cost?s.cost+gauge()[0]:'无消耗'}</small><p>${s.desc}</p></div></div>
 <div class="tabs"><button class="verm" id="learn" ${owned||trial||locked?'disabled':''}>${owned?'已习得':trial?'教学试用':locked?'通关第一山解锁':'参悟 · '+s.price+' 铜'}</button></div>
 <div class="lore">${s.boost?'<p class="combo lit"><strong>满'+gauge()[0]+'强化　</strong>'+s.boost+'</p>':''}<small>${details}</small></div></div></div>
 <div class="belt">${p.slots.map((n,i)=>`<button data-socket="${i}" class="${n===id?'picked':''}"><b>${skillKeys[i]}</b> ${n==null?'空位':arts[n].name} ${n===id?'· 卸下':''}</button>`).join('')}</div>`);
 say(owned||trial?'点击下方槽位装备或替换，再点卸下。':'参悟永久保存在当前档位。');
 shell.querySelectorAll('[data-art]').forEach(b=>b.onclick=()=>{selectedArt=+b.dataset.art;book()});
 el('learn').onclick=()=>{
  if(!calm()||locked||trial||p.arts.includes(id))return;
  if(p.copper<s.price)return say('还需 '+(s.price-p.copper)+' 铜币');
  p.copper-=s.price;p.arts.push(id);persistActiveSlot();SFX.upgrade();book();
 };
 shell.querySelectorAll('[data-socket]').forEach(b=>b.onclick=()=>{
  if(!calm()||!trial&&!p.arts.includes(id))return say('请先参悟这门武学');
  const i=+b.dataset.socket;
  if(s.ult&&p.slots.includes(alt)&&p.slots[i]!==alt)return say('只能装备一门绝技，点击「'+arts[alt].name+'」所在槽位进行替换');
  if(slot>=0)p.slots[slot]=slot===i?null:p.slots[i];
  if(slot!==i)p.slots[i]=id;
  clearMoves(true);if(!trial)persistActiveSlot();book();showDeck(state==='playing');
 });
}

function demo(){
 const cv=el('showMove');if(!cv)return;
 const g=cv.getContext('2d'),s=arts[selectedArt],id=s.id,f=Math.floor(performance.now()/64)%32,q=Math.min(23,f)/24;
 g.clearRect(0,0,380,206);g.save();g.imageSmoothingEnabled=false;
 g.translate(190,124);g.fillStyle='#957550';g.fillRect(-190,31,380,2);
 if(player.classId==='lancer'){spearDemo(g,id,q);g.restore();return}
 const row=player.classId==='warrior'?0:1;
 const move={id,left:1-q,dur:1},cell=moveCell(move);
 const sheet=ASSET_IMGS[row?'unit1':'unit2'];
 const walk=[0,10].includes(id),side=[1,2,8,11,14,32,33].includes(id);
 g.save();g.translate(walk?-100+q*193:side?-74:0,31);
 if(isAssetReady(sheet)){g.scale(.87,.87);g.translate(0,-(0));g.drawImage(sheet,cell%6*224,Math.floor(cell/6)*144,224,144,-112,-144,224,144)}
 g.restore();g.translate(walk?-100:side?-74:0,-12);g.scale(.82,.82);
motif(g,id,Math.min(268,s.r),q);
 g.restore();
}
const meltCoin=[0,15,35,80,180,400],heat=[0,10,20,35,60,100];
function openSmelt(room){
 if(state!=='playing'||room.type!=='furnace'||distance(roomCenter(room),player)>=103)return;
 const chosen=new Set();let confirming=false;
 function draw(){
  const items=player.equipStash.filter(it=>!it.locked),batch=items.filter(it=>chosen.has(it.uid));
  const stars=batch.map(it=>getItemDef(it.itemId).star);
  const gain=stars.reduce((n,i)=>n+meltCoin[i],0),fuel=stars.reduce((n,i)=>n+heat[i],0);
  const hot=room.heat||0;
  openPane('smelt','铸魂炉',`铜币 ${player.copper}　炉火 ${hot}/100`,`
  <div class="tabs"><span>批量选取</span>${heat.slice(1).map((n,i)=>`<button data-star="${i+1}">${i+1}★</button>`).join('')}<button id="emptyPot">清空</button></div>
  <div class="pile">${items.map(it=>{
   const d=getItemDef(it.itemId);return `<button class="leaf ${chosen.has(it.uid)?'picked':''}" data-uid="${it.uid}"><i>${getItemIconHtml(it.itemId)}</i><span>${d.star}★ ${d.name}${it.enhance?' +'+it.enhance:''}<small>${meltCoin[d.star]} 铜　炉火 +${heat[d.star]}</small></span></button>`
  }).join('')||'<p>暂无可熔炼的兵甲。已穿戴与已锁定装备不入炉。</p>'}</div>
  <div class="tabs"><span>${batch.length} 件　+${gain} 铜　+${fuel} 炉火</span><button id="melt" class="verm" ${gain?'':'disabled'}>${confirming?'确认销毁高星装备':'熔炼所选'}</button></div>`);
  say(confirming?'含四星或五星装备，熔炼无法撤销。再次点击确认。':hot===100?'本炉额外奖励已领取，仍可回收。':'满炉奖励一次　三星 60% · 四星 32% · 五星 8%');
  const change=()=>{confirming=false;draw()};
  shell.querySelectorAll('[data-star]').forEach(b=>b.onclick=()=>{
   const ids=items.filter(it=>getItemDef(it.itemId).star===+b.dataset.star).map(it=>it.uid),all=ids.every(id=>chosen.has(id));
   ids.forEach(id=>all?chosen.delete(id):chosen.add(id));change();
  });
  shell.querySelectorAll('[data-uid]').forEach(b=>b.onclick=()=>{const id=b.dataset.uid;if(chosen.has(id))chosen.delete(id);else chosen.add(id);change()});
  el('emptyPot').onclick=()=>{chosen.clear();change()};
  el('melt').onclick=()=>{
   if(!gain||state!=='playing'||!dungeon.rooms.includes(room)||distance(roomCenter(room),player)>=103||batch.some(it=>it.locked||!player.equipStash.includes(it)))return;
   if(!confirming&&stars.some(s=>s>=4)){confirming=true;draw();return}
   player.equipStash=player.equipStash.filter(it=>!batch.includes(it));
   player.copper+=gain;room.heat=Math.min(100,hot+fuel);
   let reward='';
   if(hot<100&&room.heat===100){
    const x=Math.random(),id=rollEquipIdByExactStar(x<.60?3:x<.92?4:5);
    addItemToStash(id);reward=' · 获得 '+getItemDef(id).star+'★ '+getItemDef(id).name;
   }
   chosen.clear();persistActiveSlot();SFX.upgrade();change();say('熔炼完成　+'+gain+' 铜币'+reward);
  };
 }
 draw();
}
const roomCenter=r=>({x:r.cx,y:r.cy});
function deathMenu(){
 closePane();clearMoves(true);persistActiveSlot();
 const cost=30*currentFloor,b=el('buyLife');
 b.disabled=player.copper<cost;
 b.textContent='半血复活 · '+cost+' 铜';gameOverSub.textContent+='　持有 '+player.copper+' 铜'+(b.disabled?' · 铜币不足':'');
 b.onclick=()=>{
  if(state!=='gameover'||!dungeon||player.copper<cost)return;
  player.copper-=cost;player.hp=Math.ceil(player.maxHp/2);player.invuln=2;player.downed=false;player.revivingAlly=false;
  player.hitInvulnByEnemy={};gameOverOverlay.classList.add('hidden');state='playing';
  persistActiveSlot();syncClassControls();updateHUD();SFX.spring();showBanner('重返战阵 · 免伤2秒',1.5);
  if(isCoopLive()){coopSend({type:'paid_return',fromId:coop.myId,hp:player.hp});sendPlayerStateNow()}
 };
}
let zoom=1,panX=0,panY=0;
function floorPlan(){
 if(!dungeon||state!=='playing')return;
 zoom=1;panX=panY=0;
 openPane('plan',atHome()?'别院导览':'楼层舆图',atHome()?'听风别院':MOUNTAINS[currentMountainIdx].name+' · 第'+currentFloor+'层'+(isCoopLive()?' · 联机实时':' · 已暂停'),`<canvas id="plan"></canvas><div class="tabs"><span>朱砂为你　青色为同伴${atHome()?'':'　灰色待探'}</span><button id="minus">−</button><button id="homeZoom">居中</button><button id="plus">＋</button></div>`);
 const cv=el('plan'),pointers=new Map();
 const scale=v=>{zoom=Math.min(5,Math.max(.65,zoom*v))};
 el('minus').onclick=()=>scale(.8);el('plus').onclick=()=>scale(1.25);el('homeZoom').onclick=()=>{panX=panY=0;zoom=1};
 cv.onwheel=e=>{e.preventDefault();scale(e.deltaY<0?1.1:.91)};
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pointers.set(e.pointerId,e)};
 cv.onpointermove=e=>{
  const prev=pointers.get(e.pointerId);if(!prev)return;
  const other=[...pointers.values()].find(p=>p.pointerId!==e.pointerId);
  if(other)scale(Math.hypot(e.x-other.x,e.y-other.y)/Math.max(1,Math.hypot(prev.x-other.x,prev.y-other.y)));
  else{panX+=e.x-prev.x;panY+=e.y-prev.y}pointers.set(e.pointerId,e);
 };
 cv.onpointerup=cv.onpointercancel=e=>pointers.delete(e.pointerId);
}
function paintPlan(){
 const cv=el('plan');if(!cv||!dungeon)return;
 const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
 if(cv.width!==2*w||cv.height!==2*h){cv.width=w*2;cv.height=h*2}
 const g=cv.getContext('2d');g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,w,h);
 if(atHome())return yardPlan(g,w,h);
 const vis=getDungeonVisibilitySets(),rs=dungeon.rooms;
 const shown=rs.filter(r=>r.visited||vis.adjRoomIds.has(r.id));
 const x=shown.map(r=>r.cx),y=shown.map(r=>r.cy),x1=Math.min(...x),x2=Math.max(...x),y1=Math.min(...y),y2=Math.max(...y);
 const s=Math.min(.21,(w-120)/(x2-x1||1),(h-80)/(y2-y1||1))*zoom;
 const X=v=>w/2+panX+(v-(x1+x2)/2)*s,Y=v=>h/2+panY+(v-(y1+y2)/2)*s;
 g.lineWidth=3;g.strokeStyle='#8d704c';
 for(const c of dungeon.corridors)if(vis.visCorrIds.has(c.id)){
  const a=rs[c.aId],b=rs[c.bId];g.beginPath();g.moveTo(X(a.cx),Y(a.cy));g.lineTo(X(b.cx),Y(b.cy));g.stroke()
 }
 const labels={spawn:'山门',spring:'灵泉',bell:'古钟',apothecary:'药庐',furnace:'铸魂炉',boss:'首领',chest:'秘藏',normal:'兵'};
 g.font='13px JianghuPixel';g.textAlign='center';g.textBaseline='middle';
 for(const r of rs){
  if(!r.visited&&!vis.adjRoomIds.has(r.id))continue;
  const u=X(r.cx),v=Y(r.cy),name=r.visited?labels[r.type]:'？',a=name.length*7+6;
  g.fillStyle=r.visited?r.cleared?'#345348':'#85392a':'#46403b';g.fillRect(u-a,v-11,2*a,22);
  g.fillStyle='#ffe5b1';g.fillText(name,u,v);
 }
 for(const unit of [player,...allies.values()]){
  g.fillStyle=unit===player?'#fc492b':'#45e2cc';g.fillRect(X(unit.x)-5,Y(unit.y)+8,10,10);
 }
}

// Hand-drawn 24px glyphs, cached once per browser session.
const glyphs=new Map();
function icon(id){
 if(!glyphs.has(id)){
  const c=document.createElement('canvas');c.width=c.height=24;
  const g=c.getContext('2d'),{ring:R,line:L,dot:D}=inkBrush(g,1);
  const a=arts[id]?.color||'#edbb75',w='#fff2bd',r='#c95333',s='#795438';
  const path=(pts,col=a,n=1)=>{for(let i=2;i<pts.length;i+=2)L(pts[i-2],pts[i-1],pts[i],pts[i+1],col,n)};
  const blade=(x,y,u,v)=>{L(x,y,u,v,a,2);L(x,y,u,v,w);L(x-2,y-2,x+2,y+2,r);L(x-1,y+1,x-4,y+4,s,2)};
  const slash=d=>{for(let i=0;i<3;i++)path([3,18-i+d,9,15-i+d,16,8-i+d,18,4-i+d],i?a:w)};
  if(id===0||id===16){for(let i=0;i<2;i++)path([3+7*i,18,10+7*i,11,7+7*i,6],i?a:w,2);L(2,12,7,12,r)}
  if(id===1){for(let i=-1;i<2;i++)path([11+i*4,16,11+i*6,10,11+i*9,4,13+i*6,11,11+i*4,16],i?a:w)}
  if(id===2){R(11,10,9,w,1,1,-.55,3.3);R(10,9,8,a,1,2,-.3,2.78);D(8,5,w,2)}
  if(id===3||id===6){blade(6,16,19,3);L(5,4,18,19,a,2);if(id===6){L(2,11,21,11,w);L(12,2,12,21,w)}}
  if(id===4){for(let i=0;i<3;i++){let x=7+i*6,y=i===1?3:6;L(x,y,x-4,y+13,a,2);L(x-3,y+3,x+2,y+5,w)}}
  if(id===5){for(let i=0;i<2;i++){R(8+i*7,8,3,i?a:w);R(8+i*7,17,5,i?a:w,1,1,3.14,3.14)}}
  if(id===7){path([2,18,17,11,19,10],a,2);L(13,8,16,15,w);L(17,8,21,5,r,2);L(7,3,7,11,w);L(4,7,10,7,w)}
  if(id===8){for(let i=0;i<4;i++)R(6+3*i,17-3*i,3,i%2?w:a);path([16,3,21,3,21,8],w,2)}
  if(id===12){path([2,18,7,9,10,12,14,5,21,18,2,18],a,2);path([9,19,13,13,10,10,12,2],w);if(id===12)R(12,12,10,r)}
  if(id===9||id===19){path([12,3,20,6,18,15,12,21,5,15,3,6,12,3],a,2);L(12,6,12,17,w,2);L(7,9,16,9,w);if(id===9)D(10,9,r,4)}
  if(id===10){L(1,10,9,10,a);L(4,13,14,13,w);path([5,19,17,7,14,5,21,3,19,10,17,7],a,2)}
  if(id===11||id===17){slash(0);if(id===11)slash(5);else blade(7,16,19,4)}
  if(id===13){for(let i=0;i<3;i++)R(11,12,3+i*3,i===1?w:a,1,1,-2.8,5.6);D(10,10,w,3)}
  if(id===14||id===18){path([11,16,9,6,12,2,15,6,13,16,11,16],a);L(12,4,12,15,w);L(6,15,17,15,a,2);L(12,17,12,21,r,2);if(id===14){L(2,6,6,12,w);L(21,6,17,12,w)}}
  if(id===15){path([4,19,2,9,8,13,11,3,16,12,21,7,19,18,12,21,4,19],a,2);path([8,18,12,12,15,18],w,2)}
  if(id===20){R(12,14,6,r,1,3);D(10,12,r,6);L(10,4,10,9,a,2);L(14,4,14,9,a,2);L(9,4,16,4,w,2);L(8,12,8,15,w)}
  if(id===21){path([2,12,6,8,12,6,18,8,22,12,17,16,12,18,6,16,2,12],a);R(12,12,3,w);L(4,20,20,4,r,2)}
  if(id===22){path([4,7,19,7,19,19,4,19,4,7],a,2);path([8,7,9,3,15,3,16,7],w);L(4,12,19,12,w);D(11,11,r,4)}
  if(id>=24&&id<=31){
    if([24,27,29,31].includes(id))R(12,12,9,a,1,1,id*.9,4.5);
    for(let j=0;j<(id===26?3:1);j++)blade(6+j*3,15+j*2,15+j*3,3+j*2);
    if(id===28||id===30)path([3,10,8,6,8,12,16,12,16,18,21,14],a);
    if(id===25||id===31)for(let i=0;i<3;i++)L(10+i*3,20,14+i*3,16,r);
  }
if(id===32||id===33){slash(0);R(13,10,id===32?4:9,a,1,1);if(id===33)blade(7,14,19,2)}
if(id===34)path([2,17,6,8,9,13,13,4,21,17,2,17],a,2);
if(id===35){path([4,4,19,4,18,14,12,20,5,14,4,4],a,2);L(12,3,12,18,w)}
if(id===36){R(11,12,8,w,1,2,1,5);blade(11,15,11,2)}
if(id===37){path([2,16,6,9,11,14,17,5,21,9],w,2);R(9,13,7,a,1,1,1,4);D(17,7,r)}
  if(id===23){for(let i=0;i<3;i++)path([5+i*5,4,5+i*5,19],i?a:w,2);L(3,4,18,4,w);L(3,19,18,19,w);L(2,11,21,11,r,2)}
  if(id===null){L(6,12,18,12,s,2);L(12,6,12,18,s,2)}
  glyphs.set(id,c.toDataURL());
 }
 return '<img alt="" draggable="false" src="'+glyphs.get(id)+'">';
}
const controlKey='mfzc_v040_controls';
const DEFAULT_BINDS={
 up:'KeyW',down:'KeyS',left:'KeyA',right:'KeyD',
 attack:'KeyJ',guard:'KeyK',evade:'Space',stealth:'ShiftLeft',
 potion:'KeyR',interact:'KeyE',
 s0:'KeyZ',s1:'KeyX',s2:'KeyC',s3:'KeyV',
 bag:'KeyI',book:'KeyB',map:'KeyM',pause:'Escape'
};
const BIND_LABELS={
 up:'向上移动',down:'向下移动',left:'向左移动',right:'向右移动',
 attack:'普攻 / 蓄力',guard:'格挡 / 收枪',evade:'闪避',stealth:'潜行',
 potion:'使用血瓶',interact:'交互 / 拾取',
 s0:'武学槽一',s1:'武学槽二',s2:'武学槽三',s3:'武学槽四',
 bag:'装备 / 行囊',book:'藏经阁 / 武学',map:'地图 / 导览',pause:'暂停 / 返回'
};
const fresh=()=>({auto:true,numbers:true,sensitivity:1,size:1.12,opacity:.96,positions:{},sizes:{},binds:{...DEFAULT_BINDS}});
const rawCtrl=loadStorage(controlKey,{});
let control={...fresh(),...rawCtrl,positions:{...(rawCtrl.positions||{})},sizes:{...(rawCtrl.sizes||{})},binds:{...DEFAULT_BINDS,...(rawCtrl.binds||{})}};
function keyLabel(code){
 if(!code)return '未设';
 if(code.startsWith('Key'))return code.slice(3);
 if(code.startsWith('Digit'))return code.slice(5);
 const map={Space:'Space',ShiftLeft:'LShift',ShiftRight:'RShift',ControlLeft:'LCtrl',ControlRight:'RCtrl',AltLeft:'LAlt',AltRight:'RAlt',Escape:'Esc',Tab:'Tab',Enter:'Enter',Backspace:'Bksp',ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→',Backquote:'~',Minus:'-',Equal:'=',BracketLeft:'[',BracketRight:']',Semicolon:';',Quote:"'",Comma:',',Period:'.',Slash:'/'};
 return map[code]||code;
}
function isKeyBoundAnywhere(code){return Object.values(control.binds).includes(code)}
function isBind(code,action){
 if(!code)return false;
 if(control.binds[action]===code)return true;
 if(action==='stealth'&&control.binds.stealth==='ShiftLeft'&&code==='ShiftRight'&&!isKeyBoundAnywhere('ShiftRight'))return true;
 if(action==='interact'&&control.binds.interact==='KeyE'&&code==='KeyG'&&!isKeyBoundAnywhere('KeyG'))return true;
 const arr={up:'ArrowUp',down:'ArrowDown',left:'ArrowLeft',right:'ArrowRight'}[action];
 if(arr&&code===arr&&!isKeyBoundAnywhere(arr))return true;
 return false;
}
function isActionDown(action){
 if(keys[control.binds[action]])return true;
 const arr={up:'ArrowUp',down:'ArrowDown',left:'ArrowLeft',right:'ArrowRight'}[action];
 if(arr&&keys[arr]&&!isKeyBoundAnywhere(arr))return true;
 return false;
}
const padDefs={
 attack:[53,54,84],guard:[145,46,60],stealth:[219,44,54],potion:[290,43,52],
 evade:[48,151,62],s0:[246,110,61],s1:[190,159,61],s2:[134,209,61],s3:[63,232,61],
 bag:[0,0,52],book:[0,0,52],interact:[0,0,64],joy:[0,0,104]
};
const padNames={attack:'普攻',guard:'格挡',stealth:'潜行',potion:'血瓶',evade:'闪避',s0:'招一',s1:'招二',s2:'招三',s3:'招四',bag:'装备',book:'武学',interact:'交互',joy:'摇杆'};
const pads={};
function padPos(key,w,h,opts){
 const [x,y,d]=padDefs[key];
 const compact=Math.min(w,h)<520;
 const u=compact?Math.max(.84,Math.min(1.22,w/780,h/450)):Math.min(1.18,w/837,h/486);
 const ind=(opts.sizes&&opts.sizes[key])||1;
 const v=key==='joy'?Math.max(58,Math.min(180,getJoyRadius()*2*ind/((control.sizes?.joy)||1))):d*u*opts.size*ind;
 const pos=opts.positions[key],left=key==='bag'||key==='book';
 let cx,cy;
 if(pos){cx=pos[0]*w;cy=pos[1]*h}
 else if(key==='joy'){cx=Math.max(v/2+24,w*.11);cy=h-Math.max(v/2+20,h*.18)}
 else if(key==='interact'){cx=w*.5;cy=h*.76}
 else if(left){cx=u*46;cy=h*(key==='bag'?.40:.54)}
 else{cx=w-x*u*Math.min(1.35,opts.size);cy=h-y*u*Math.min(1.35,opts.size)}
 return [Math.max(2,Math.min(w-v-2,cx-v/2)),Math.max(2,Math.min(h-v-2,cy-v/2)),v];
}
function setPads(){
 for(const key in pads){
  const [x,y,d]=padPos(key,innerWidth,innerHeight,control);
  for(const b of pads[key]){
   b.style.setProperty('--x',x+'px');b.style.setProperty('--y',y+'px');b.style.setProperty('--d',d+'px');
   b.style.setProperty('--op',control.opacity);
  }
 }
 if(btnInteract){
  const hasCustom=!!(control.positions.interact||control.sizes.interact);
  btnInteract.classList.toggle('custom-pad',hasCustom);
  if(hasCustom){
   const [x,y,d]=padPos('interact',innerWidth,innerHeight,control);
   btnInteract.style.setProperty('--x',x+'px');btnInteract.style.setProperty('--y',y+'px');
   btnInteract.style.setProperty('--d',d+'px');btnInteract.style.setProperty('--op',control.opacity);
  }
 }
 layoutJoysticks();
 syncSettingsUI();
}
function refreshHotkeyLabels(){
 if(!pads.s0)return;
 for(let i=0;i<4;i++){
  const b=pads['s'+i]?.[0];if(!b)continue;
  const lbl=keyLabel(control.binds['s'+i]);
  b.dataset.key=lbl;
  const hk=b.querySelector('.hotkey');if(hk)hk.textContent=lbl;
  const id=b.art;
  b.title=lbl+' '+(arts[id]?.name||'装备武学');
 }
 if(pads.book?.[0])pads.book[0].title='藏经阁 '+keyLabel(control.binds.book);
 if(pads.evade?.[0])pads.evade[0].title='闪避 '+keyLabel(control.binds.evade);
}
function arrange(){
 const cfg=JSON.parse(JSON.stringify(control));
 cfg.sizes=cfg.sizes||{};cfg.positions=cfg.positions||{};
 let pickedKey='attack';
 openPane('layout','自定义按键布局','拖动调整位置 · 点选按键可单独缩放',`<div class="knobs">
 <label>整体尺寸<input type="range" id="size" min=".7" max="1.8" step=".05" value="${cfg.size}"><span id="sizeVal">${Math.round(cfg.size*100)}%</span></label>
 <label>单独缩放(<span id="pickName">${padNames[pickedKey]}</span>)<input type="range" id="indSize" min=".7" max="1.8" step=".05" value="${cfg.sizes[pickedKey]||1}"><span id="indVal">${Math.round((cfg.sizes[pickedKey]||1)*100)}%</span></label>
 <label>透明度<input type="range" id="opacity" min=".3" max="1" step=".05" value="${cfg.opacity}"></label>
 <label>灵敏度<input type="range" id="sensitivity" min=".5" max="2" step=".1" value="${cfg.sensitivity}"></label>
 <label><input type="checkbox" id="auto" ${cfg.auto?'checked':''}>自动索敌</label><label><input id="numbers" type="checkbox" ${cfg.numbers?'checked':''}>冷却数字</label>
 </div><div id="mock"></div><div class="tabs"><button id="undo">恢复默认</button><button id="keep" class="verm">保存布局</button></div>`);
 const box=el('mock');
 const allKeys=[...Object.keys(pads),'interact','joy'];
 const syncPicked=()=>{
  el('pickName').textContent=padNames[pickedKey]||pickedKey;
  const v=cfg.sizes[pickedKey]||1;
  el('indSize').value=v;el('indVal').textContent=Math.round(v*100)+'%';
 };
 const draw=()=>{
  const k=Math.min(box.clientWidth/innerWidth,box.clientHeight/innerHeight);
  const dx=(box.clientWidth-innerWidth*k)/2,dy=(box.clientHeight-innerHeight*k)/2;
  box.innerHTML='<div class="bounds"></div>';
  box.firstChild.style.cssText=`left:${dx}px;top:${dy}px;width:${innerWidth*k}px;height:${innerHeight*k}px`;
  for(const key of allKeys){
   const b=document.createElement('button'),[x,y,v]=padPos(key,innerWidth,innerHeight,cfg);
   b.textContent=padNames[key];
   if(key==='joy')b.classList.add('joy-mock');
   if(key===pickedKey)b.classList.add('picked');
   b.style.cssText=`left:${dx+x*k}px;top:${dy+y*k}px;width:${v*k}px;height:${v*k}px;opacity:${cfg.opacity}`;
   b.onpointerdown=e=>{
    pickedKey=key;syncPicked();
    box.querySelectorAll('button').forEach(btn=>btn.classList.toggle('picked',btn===b));
    b.setPointerCapture(e.pointerId);
   };
   b.onpointermove=e=>{
    if(!b.hasPointerCapture(e.pointerId))return;
    const r=box.getBoundingClientRect();
    cfg.positions[key]=[Math.max(.02,Math.min(.98,(e.x-r.left-dx)/k/innerWidth)),Math.max(.04,Math.min(.96,(e.y-r.top-dy)/k/innerHeight))];
    const [nx,ny]=padPos(key,innerWidth,innerHeight,cfg);
    b.style.left=dx+nx*k+'px';b.style.top=dy+ny*k+'px';
   };
   box.append(b);
  }
 };
 el('size').oninput=e=>{cfg.size=+e.target.value;el('sizeVal').textContent=Math.round(cfg.size*100)+'%';draw()};
 el('indSize').oninput=e=>{cfg.sizes[pickedKey]=+e.target.value;el('indVal').textContent=Math.round(cfg.sizes[pickedKey]*100)+'%';draw()};
 for(const key of ['opacity','sensitivity','auto','numbers'])el(key).oninput=e=>{
  cfg[key]=e.target.type==='checkbox'?e.target.checked:+e.target.value;draw()
 };
 el('undo').onclick=()=>{
  const savedBinds=cfg.binds;
  Object.assign(cfg,fresh(),{binds:savedBinds});
  el('size').value=cfg.size;el('sizeVal').textContent=Math.round(cfg.size*100)+'%';
  el('opacity').value=cfg.opacity;el('sensitivity').value=cfg.sensitivity;
  el('auto').checked=el('numbers').checked=true;syncPicked();draw();
 };
 el('keep').onclick=()=>{control=cfg;saveStorage(controlKey,control);setPads();closePane()};
 syncPicked();draw();
}
function openKeybinds(){
 const draft={...DEFAULT_BINDS,...control.binds};
 let listening=null;
 const renderList=()=>{
  const grid=el('bindGrid');if(!grid)return;
  grid.innerHTML=Object.keys(DEFAULT_BINDS).map(act=>`<div class="bind-row"><span>${BIND_LABELS[act]}</span><button class="bind-key${listening===act?' listening':''}" data-act="${act}">${listening===act?'请按键…':keyLabel(draft[act])}</button></div>`).join('');
  grid.querySelectorAll('.bind-key').forEach(btn=>btn.onclick=()=>{
   listening=listening===btn.dataset.act?null:btn.dataset.act;
   say(listening?`正在为「${BIND_LABELS[listening]}」监听键盘按键（按 Esc 取消）`:'');
   renderList();
  });
 };
 openPane('binds','自定义按键绑定','点击右侧键位后按下任意键盘按键（含移动/普攻/武学/界面）',`<div id="bindGrid" class="bind-grid"></div><div class="tabs"><button id="bindReset">恢复默认键位</button><button id="bindSave" class="verm">保存键位</button></div>`);
 const onCapture=e=>{
  if(panelMode!=='binds'){window.removeEventListener('keydown',onCapture,true);return}
  if(!listening)return;
  e.preventDefault();e.stopImmediatePropagation();
  if(e.code==='Escape'&&listening!=='pause'){listening=null;say('已取消修改');renderList();return}
  const conflict=Object.keys(draft).find(k=>k!==listening&&draft[k]===e.code);
  if(conflict){draft[conflict]=draft[listening];say(`已将「${BIND_LABELS[listening]}」设为 ${keyLabel(e.code)}，并与「${BIND_LABELS[conflict]}」互换`)}
  else say(`已将「${BIND_LABELS[listening]}」设为 ${keyLabel(e.code)}`);
  draft[listening]=e.code;listening=null;renderList();
 };
 window.addEventListener('keydown',onCapture,true);
 el('bindReset').onclick=()=>{Object.assign(draft,DEFAULT_BINDS);listening=null;say('已恢复默认键位（记得点保存）');renderList()};
 el('bindSave').onclick=()=>{
  control.binds={...draft};saveStorage(controlKey,control);
  refreshHotkeyLabels();window.removeEventListener('keydown',onCapture,true);closePane();
 };
 el('shut').addEventListener('click',()=>window.removeEventListener('keydown',onCapture,true));
 renderList();
}
function showDeck(vis){
 if(!vis){aimDrag=null;if(el("cancelArt"))el("cancelArt").hidden=true}
 if(!pads.s0)return;
 for(const key of ['s0','s1','s2','s3','book','evade']){
  const b=pads[key][0];b.classList.toggle('hidden',!vis);
  if(!vis)continue;
  const i=+key[1],id=key==='evade'?16:key==='book'?23:player.slots[i];
  const kLbl=key.startsWith('s')?keyLabel(control.binds[key]):'';
  if(key.startsWith('s'))b.dataset.key=kLbl;
  if(b.art===id){
   if(key.startsWith('s')){const hk=b.querySelector('.hotkey');if(hk&&hk.textContent!==kLbl)hk.textContent=kLbl}
   continue;
  }
  b.classList.toggle('empty-slot',id==null);b.art=id;b.innerHTML=icon(id)+'<span class="big-char">'+(id===23?'武学':arts[id]?.name||kLbl)+'</span><em></em>';
  if(key[0]==='s'&&id!=null)b.insertAdjacentHTML('afterbegin','<b class="hotkey">'+kLbl+'</b>');
  b.title=id===23?'藏经阁 '+keyLabel(control.binds.book):id===16?'闪避 '+keyLabel(control.binds.evade):kLbl+' '+(arts[id]?.name||'装备武学');
 }
}
function litSkill(id,k){
return secondUse(id,k)||(id===14&&k.crush)||arts[id].boost&&k[gauge()[1]]>=gauge()[2];
}
function tickDeck(){
 if(panelMode){
  if(state!==panelOrigin||panelMode==='book'&&!calm()||panelMode==='smelt'&&(player.downed||findRoomContaining(player.x,player.y)?.type!=='furnace'))return closePane();
  if(panelMode==='book')demo();if(panelMode==='plan')paintPlan();
 }
 if(state!=='playing'||!player||!pads.s0)return;
 const k=player.kit;
 for(const key of ['s0','s1','s2','s3','evade']){
  const b=pads[key][0],id=b.art;if(id==null)continue;
  const cd=secondUse(id,k)?0:k.cd[id];
const word=secondUse(id,k)?({1:'接刀',9:'震碎',12:'拔剑',13:'反斩',24:'再转',28:'取枪',30:'落地'})[id]:
 k.hold?.id===id&&k.peak!=null?(k.peak>=(id===14?1.5:1.2)||k.crush?'满蓄':k.peak.toFixed(1)+'秒'):
 k.hold?.id===id&&k.hold.time>=.3&&litSkill(id,k)?'强化':arts[id].name;
 b.classList.toggle('dry',k[gauge()[1]]<costOf(id));
  const label=b.querySelector('.big-char');if(label&&label.textContent!==word)label.textContent=word;
  b.classList.toggle('ready',!cd&&!!litSkill(id,k));
  b.style.setProperty('--cd',cd/arts[id].cd*360+'deg');
  const v=cd&&control.numbers?(cd>1?Math.ceil(cd):cd.toFixed(1))+'':'';
  if(b.lastChild.textContent!==v)b.lastChild.textContent=v;
 }
}
function drawStick(g){
 g.save();g.translate(joyMove.baseX,joyMove.baseY);g.globalAlpha=.78*control.opacity;
 const r=joyMove.radius;
 for(const [x,y,v,c] of [[0,0,r,'#221d1b'],[joyMove.knobX-joyMove.baseX,joyMove.knobY-joyMove.baseY,r*.43,joyMove.active?'#ad3e25':'#79492d']]){
  const {ring}=inkBrush(g,2);
  g.fillStyle=c;g.beginPath();g.arc(x,y,v,0,7);g.fill();
  ring(x,y,v,'#c8a467');ring(x,y,v-5,'#996b3c');
 }
 g.restore();
}
function mountControls(){
 document.body.insertAdjacentHTML('beforeend','<div id="cancelArt" hidden>松开取消</div>');
 for(const [key,ids] of Object.entries({attack:['btnWarriorAtk','btnAssassinAtk'],guard:['btnWarriorDef'],potion:['btnPotion'],stealth:['btnStealth'],bag:['btnEquip']})){
  pads[key]=ids.map((id,i)=>{
   const b=el(id);b.classList.add('medal');
   const im={attack:i?17:18,guard:19,potion:20,stealth:21,bag:22}[key];
   if(key==='bag')b.innerHTML='<span class="big-char">装备</span>';
   b.insertAdjacentHTML('afterbegin',key==='potion'?'<img alt="血瓶" src="assets/ink/elixir.webp">':icon(im));return b
  })
 }
 for(const key of ['book','evade','s0','s1','s2','s3']){
  const b=document.createElement('button');b.id=key;b.className='medal hidden';pads[key]=[b];document.body.appendChild(b);
  if(key==='book'){b.onclick=()=>openBook();continue}
  b.onpointerdown=e=>{
   e.preventDefault();if(aimDrag||panelMode)return;
   if(b.art==null)return openBook();
   beginSkill(b.art);b.setPointerCapture(e.pointerId);aimDrag={id:b.art,x:e.x,y:e.y,pid:e.pointerId,a:null,range:null};
  };
  b.onpointermove=e=>{
   const d=aimDrag;if(!d||e.pointerId!==d.pid)return;
   const x=e.x-d.x,y=e.y-d.y,len=Math.hypot(x,y)*control.sensitivity;
   if(len<10){d.a=null;d.range=null;d.cancel=false;el('cancelArt').hidden=true;return}
   d.a=dragAngle(x,y);d.range=arts[d.id].r*Math.min(1,len/68);el('cancelArt').hidden=false;
   const r=el('cancelArt').getBoundingClientRect();d.cancel=e.x>=r.left&&e.x<=r.right&&e.y>=r.top&&e.y<=r.bottom;
   el('cancelArt').classList.toggle('hot',d.cancel);
  };
  b.onpointerup=b.onpointercancel=e=>{
   const d=aimDrag;if(!d||e.pointerId!==d.pid)return;
   el('cancelArt').hidden=true;aimDrag=null;if(!d.cancel&&e.type==='pointerup')releaseSkill(d.id,d.a,d.range);else cancelHold();
  };
 }
 el('arrange').onclick=arrange;
 if(el('btnKeybinds'))el('btnKeybinds').onclick=openKeybinds;
 if(el('settingBtnSize'))el('settingBtnSize').oninput=e=>{
  control.size=+e.target.value;saveStorage(controlKey,control);setPads();
 };
 el('mapBook').onclick=()=>openBook();
 miniCanvas.onclick=floorPlan;miniCanvas.title='放大地图 '+keyLabel(control.binds.map);
 window.addEventListener('resize',setPads);setPads();showDeck(state==='playing');refreshHotkeyLabels();
 window.addEventListener('keydown',e=>{
  if(panelMode==='binds')return;
  if(rally){if(e.code==='Escape'||isBind(e.code,'pause'))quitRally();e.stopImmediatePropagation();return}
  if(teamBag){
   if(!e.repeat&&(e.code==='Escape'||isBind(e.code,'pause')||isBind(e.code,'bag')))closeEquipModal();
   e.stopImmediatePropagation();return;
  }
  if(panelMode){
   if(e.code==='Escape'||isBind(e.code,'pause')||(isBind(e.code,'book')&&panelMode==='book')||(isBind(e.code,'map')&&panelMode==='plan'))closePane();
   e.stopImmediatePropagation();return
  }
  if(e.repeat)return;
  const c=e.code;
  if(isBind(c,'interact')&&atHome()&&state==='playing'&&activeInteractable?.house){triggerInteract();e.stopImmediatePropagation();return}
  if(isBind(c,'book')&&player&&['playing','map'].includes(state)){openBook();return}
  if(state!=='playing'||!player)return;
  if(isBind(c,'map')){floorPlan();return}
  if(isBind(c,'evade')){e.preventDefault();cast(16);return}
  for(let i=0;i<4;i++)if(isBind(c,'s'+i)){e.preventDefault();beginSkill(player.slots[i]);return}
 },true);
 window.addEventListener('blur',()=>{cancelHold();aimDrag=null;el('cancelArt').hidden=true});
 window.addEventListener('keyup',e=>{
  if(panelMode==='binds'||!player)return;
  for(let i=0;i<4;i++)if(isBind(e.code,'s'+i)){releaseSkill(player.slots[i]);return}
 },true);
}

  window.addEventListener('resize', resize);
  // Read saves and build selectable classes before the first menu click, even on a slow connection.
  buildClassSelectUI(); loadAllPersistent(); resize();
  mountControls();
  lastTime = performance.now(); animId = requestAnimationFrame(loop);
  window.onload = () => {
    initWeaponSprites();
    setTimeout(() => checkForUpdates(false), 600);
  };
})();
