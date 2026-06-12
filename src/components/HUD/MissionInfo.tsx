import { Package, MapPin, ArrowRight } from "lucide-react";
import { useGameStore } from "@/game/state";

export function MissionInfo() {
  const currentMission = useGameStore((state) => state.currentMission);
  const hasCargo = useGameStore((state) => state.hasCargo);
  const islands = useGameStore((state) => state.islands);
  const nearestIslandId = useGameStore((state) => state.nearestIslandId);
  const toggleMissionPanel = useGameStore((state) => state.toggleMissionPanel);

  const getIslandName = (id: number) => {
    return islands.find((i) => i.id === id)?.name || "未知";
  };

  if (!currentMission) {
    return (
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20">
        <button
          onClick={toggleMissionPanel}
          className="bg-gradient-to-r from-stone-800/90 to-stone-700/90 backdrop-blur-sm rounded-lg px-6 py-3 border-2 border-amber-600/50 shadow-lg hover:border-amber-500 transition-all hover:shadow-xl"
        >
          <div className="flex items-center gap-3">
            <Package className="w-5 h-5 text-amber-400" />
            <span className="text-amber-100 font-medium">查看可用任务</span>
          </div>
        </button>
      </div>
    );
  }

  const targetIslandId = hasCargo
    ? currentMission.toIslandId
    : currentMission.fromIslandId;
  const targetName = getIslandName(targetIslandId);
  const isNearTarget = nearestIslandId === targetIslandId;

  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20">
      <div
        className={`backdrop-blur-sm rounded-lg px-6 py-3 border-2 shadow-lg transition-all ${
          isNearTarget
            ? "bg-gradient-to-r from-emerald-800/90 to-emerald-700/90 border-emerald-500"
            : "bg-gradient-to-r from-stone-800/90 to-stone-700/90 border-amber-600/50"
        }`}
      >
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Package
              className={`w-5 h-5 ${hasCargo ? "text-emerald-400" : "text-amber-400"}`}
            />
            <span className="text-amber-100 font-medium">
              {hasCargo ? "运送中" : "前往装货"}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-amber-300" />
            <span className="text-amber-200 text-sm">
              {getIslandName(currentMission.fromIslandId)}
            </span>
            <ArrowRight className="w-4 h-4 text-amber-500" />
            <span className="text-amber-200 text-sm font-medium">
              {getIslandName(currentMission.toIslandId)}
            </span>
          </div>

          {hasCargo && (
            <div className="px-2 py-1 bg-emerald-900/50 rounded text-emerald-300 text-xs">
              已装载
            </div>
          )}

          {isNearTarget && (
            <div className="px-2 py-1 bg-yellow-900/50 rounded text-yellow-300 text-xs animate-pulse">
              {hasCargo ? "正在卸货..." : "正在装货..."}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
