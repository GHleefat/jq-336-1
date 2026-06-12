import { create } from "zustand";
import {
  AirshipState,
  IslandData,
  Mission,
  GamePhase,
  WindState,
  Vector3,
} from "./types";
import { GAME_CONFIG, ISLAND_NAMES, CARGO_TYPES } from "./config";

function generateIslands(): IslandData[] {
  const islands: IslandData[] = [];
  const { COUNT, SPREAD, MIN_HEIGHT, MAX_HEIGHT, MIN_RADIUS, MAX_RADIUS } =
    GAME_CONFIG.ISLANDS;

  const colors = [
    "#7cb342",
    "#8bc34a",
    "#9ccc65",
    "#aed581",
    "#689f38",
    "#558b2f",
    "#33691e",
  ];

  for (let i = 0; i < COUNT; i++) {
    const angle = (i / COUNT) * Math.PI * 2 + Math.random() * 0.3;
    const distance = 80 + Math.random() * (SPREAD - 80);
    const x = Math.cos(angle) * distance;
    const z = Math.sin(angle) * distance;
    const y = MIN_HEIGHT + Math.random() * (MAX_HEIGHT - MIN_HEIGHT);

    islands.push({
      id: i,
      name: ISLAND_NAMES[i % ISLAND_NAMES.length],
      position: { x, y, z },
      radius: MIN_RADIUS + Math.random() * (MAX_RADIUS - MIN_RADIUS),
      height: 15 + Math.random() * 20,
      color: colors[i % colors.length],
    });
  }

  return islands;
}

function generateMissions(islands: IslandData[]): Mission[] {
  const missions: Mission[] = [];
  const { MAX_ACTIVE_MISSIONS, BASE_REWARD, REWARD_PER_DISTANCE } =
    GAME_CONFIG.MISSIONS;

  for (let i = 0; i < MAX_ACTIVE_MISSIONS; i++) {
    const fromIdx = Math.floor(Math.random() * islands.length);
    let toIdx = Math.floor(Math.random() * islands.length);
    while (toIdx === fromIdx) {
      toIdx = Math.floor(Math.random() * islands.length);
    }

    const from = islands[fromIdx];
    const to = islands[toIdx];

    const dx = to.position.x - from.position.x;
    const dy = to.position.y - from.position.y;
    const dz = to.position.z - from.position.z;
    const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

    const reward = Math.floor(BASE_REWARD + distance * REWARD_PER_DISTANCE);

    missions.push({
      id: Date.now() + i,
      fromIslandId: from.id,
      toIslandId: to.id,
      cargoType:
        CARGO_TYPES[Math.floor(Math.random() * CARGO_TYPES.length)].name,
      reward,
      distance: Math.floor(distance),
    });
  }

  return missions;
}

const initialAirshipState: AirshipState = {
  position: { x: 0, y: 150, z: 0 },
  velocity: { x: 0, y: 0, z: 0 },
  rotation: { x: 0, y: 0, z: 0 },
  angularVelocity: { x: 0, y: 0, z: 0 },
};

interface GameState {
  gamePhase: GamePhase;
  coins: number;
  airship: AirshipState;
  wind: WindState;
  islands: IslandData[];
  missions: Mission[];
  currentMission: Mission | null;
  hasCargo: boolean;
  cargoType: string | null;
  nearestIslandId: number | null;
  showMissionPanel: boolean;

  startGame: () => void;
  pauseGame: () => void;
  resumeGame: () => void;
  goToMenu: () => void;

  updateAirship: (state: Partial<AirshipState>) => void;
  updateWind: (wind: WindState) => void;

  acceptMission: (missionId: number) => void;
  completeMission: () => void;
  loadCargo: () => void;
  unloadCargo: () => void;
  refreshMissions: () => void;

  setNearestIsland: (id: number | null) => void;
  toggleMissionPanel: () => void;
  addCoins: (amount: number) => void;
}

export const useGameStore = create<GameState>((set, get) => {
  const initialIslands = generateIslands();

  return {
    gamePhase: "menu",
    coins: 200,
    airship: initialAirshipState,
    wind: {
      direction: { x: 1, y: 0 },
      strength: 5,
    },
    islands: initialIslands,
    missions: generateMissions(initialIslands),
    currentMission: null,
    hasCargo: false,
    cargoType: null,
    nearestIslandId: null,
    showMissionPanel: false,

    startGame: () => set({ gamePhase: "playing" }),
    pauseGame: () => set({ gamePhase: "paused" }),
    resumeGame: () => set({ gamePhase: "playing" }),
    goToMenu: () => set({ gamePhase: "menu" }),

    updateAirship: (state) =>
      set((prev) => ({
        airship: {
          ...prev.airship,
          ...state,
          position: state.position
            ? { ...prev.airship.position, ...state.position }
            : prev.airship.position,
          velocity: state.velocity
            ? { ...prev.airship.velocity, ...state.velocity }
            : prev.airship.velocity,
          rotation: state.rotation
            ? { ...prev.airship.rotation, ...state.rotation }
            : prev.airship.rotation,
          angularVelocity: state.angularVelocity
            ? { ...prev.airship.angularVelocity, ...state.angularVelocity }
            : prev.airship.angularVelocity,
        },
      })),

    updateWind: (wind) => set({ wind }),

    acceptMission: (missionId) => {
      const mission = get().missions.find((m) => m.id === missionId);
      if (mission) {
        set({ currentMission: mission, showMissionPanel: false });
      }
    },

    completeMission: () => {
      const { currentMission, islands } = get();
      if (currentMission) {
        const reward = currentMission.reward;
        set((state) => {
          const newMissions = state.missions.filter(
            (m) => m.id !== currentMission.id,
          );
          const freshMission = generateMissions(islands)[0];
          return {
            coins: state.coins + reward,
            currentMission: null,
            hasCargo: false,
            cargoType: null,
            missions: [...newMissions, freshMission],
          };
        });
      }
    },

    loadCargo: () => {
      const { currentMission, nearestIslandId } = get();
      if (
        currentMission &&
        nearestIslandId === currentMission.fromIslandId &&
        !get().hasCargo
      ) {
        set({ hasCargo: true, cargoType: currentMission.cargoType });
      }
    },

    unloadCargo: () => {
      const { currentMission, nearestIslandId, hasCargo } = get();
      if (
        currentMission &&
        nearestIslandId === currentMission.toIslandId &&
        hasCargo
      ) {
        get().completeMission();
      }
    },

    refreshMissions: () => {
      const islands = get().islands;
      set({ missions: generateMissions(islands) });
    },

    setNearestIsland: (id) => set({ nearestIslandId: id }),

    toggleMissionPanel: () =>
      set((state) => ({ showMissionPanel: !state.showMissionPanel })),

    addCoins: (amount) => set((state) => ({ coins: state.coins + amount })),
  };
});
