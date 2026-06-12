import { Coins } from "lucide-react";
import { useGameStore } from "@/game/state";

export function CoinDisplay() {
  const coins = useGameStore((state) => state.coins);

  return (
    <div className="absolute top-4 left-4 z-20">
      <div className="bg-gradient-to-r from-amber-900/90 to-amber-800/90 backdrop-blur-sm rounded-lg px-4 py-3 border-2 border-amber-600 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-amber-600 flex items-center justify-center shadow-inner">
            <Coins className="w-6 h-6 text-yellow-900" />
          </div>
          <div>
            <div className="text-amber-200 text-xs font-medium uppercase tracking-wider">
              金币
            </div>
            <div
              className="text-yellow-300 text-2xl font-bold"
              style={{ fontFamily: "Georgia, serif" }}
            >
              {coins.toLocaleString()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
