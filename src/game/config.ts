export const GAME_CONFIG = {
  AIRSHIP: {
    MASS: 100,
    MAX_THRUST: 40,
    RUDDER_EFFECTIVENESS: 0.8,
    ELEVATOR_EFFECTIVENESS: 0.6,
    DRAG_COEFFICIENT: 0.08,
    ANGULAR_DRAG: 0.95,
    LIFT_COEFFICIENT: 0.3,
    MAX_SPEED: 80,
  },

  WIND: {
    CHANGE_SPEED: 0.05,
    MAX_STRENGTH: 25,
    MIN_STRENGTH: 3,
    GUST_CHANCE: 0.02,
    GUST_MULTIPLIER: 1.8,
  },

  ISLANDS: {
    COUNT: 7,
    SPREAD: 400,
    MIN_HEIGHT: 60,
    MAX_HEIGHT: 220,
    MIN_RADIUS: 25,
    MAX_RADIUS: 50,
    DOCK_RADIUS: 35,
  },

  MISSIONS: {
    BASE_REWARD: 80,
    REWARD_PER_DISTANCE: 0.4,
    MAX_ACTIVE_MISSIONS: 5,
  },

  WORLD: {
    BOUNDARY: 600,
    MIN_HEIGHT: 20,
    MAX_HEIGHT: 400,
  },

  CAMERA: {
    FOLLOW_DISTANCE: 40,
    FOLLOW_HEIGHT: 15,
    FOLLOW_SMOOTHING: 0.05,
    LOOK_AHEAD: 10,
  },
} as const;

export const ISLAND_NAMES = [
  "云端港",
  "翡翠峰",
  "琥珀岛",
  "风语台",
  "星辰礁",
  "暮光堡",
  "晨曦村",
];

export const CARGO_TYPES = [
  { name: "魔法水晶", emoji: "💎", weight: 1 },
  { name: "云端草药", emoji: "🌿", weight: 0.5 },
  { name: "机械零件", emoji: "⚙️", weight: 2 },
  { name: "稀有矿石", emoji: "🪨", weight: 3 },
  { name: "古代卷轴", emoji: "📜", weight: 0.3 },
  { name: "精灵药水", emoji: "🧪", weight: 0.8 },
];
