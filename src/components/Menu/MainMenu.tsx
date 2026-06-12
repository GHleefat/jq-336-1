import { Play, Info, Settings, Wind } from "lucide-react";
import { useState } from "react";
import { useGameStore } from "@/game/state";

export function MainMenu() {
  const startGame = useGameStore((state) => state.startGame);
  const [showInstructions, setShowInstructions] = useState(false);

  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center bg-gradient-to-b from-sky-900/80 via-sky-800/70 to-amber-900/60 backdrop-blur-sm">
      <div className="text-center">
        <div className="mb-8">
          <div className="relative inline-block">
            <Wind className="w-20 h-20 text-amber-400 mx-auto mb-4 animate-pulse" />
            <div className="absolute -top-2 -right-2 text-4xl">🎈</div>
          </div>
          <h1
            className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-300 mb-2"
            style={{
              fontFamily: "Georgia, serif",
              textShadow: "0 0 40px rgba(251, 191, 36, 0.5)",
            }}
          >
            云端快递
          </h1>
          <p className="text-amber-200/80 text-lg">复古飞艇 · 奇幻送货之旅</p>
        </div>

        <div className="space-y-4">
          <button
            onClick={startGame}
            className="group relative w-64 mx-auto block"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-amber-500 rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
            <div className="relative bg-gradient-to-r from-amber-700 via-amber-600 to-amber-700 hover:from-amber-600 hover:via-amber-500 hover:to-amber-600 text-amber-50 px-8 py-4 rounded-xl border-2 border-amber-400/50 shadow-lg hover:shadow-xl transition-all">
              <div className="flex items-center justify-center gap-3">
                <Play className="w-6 h-6" />
                <span
                  className="text-xl font-bold"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  开始飞行
                </span>
              </div>
            </div>
          </button>

          <button
            onClick={() => setShowInstructions(true)}
            className="group relative w-64 mx-auto block"
          >
            <div className="relative bg-gradient-to-r from-stone-700/80 via-stone-600/80 to-stone-700/80 hover:from-stone-600/80 hover:via-stone-500/80 hover:to-stone-600/80 text-stone-200 px-8 py-3 rounded-xl border-2 border-stone-500/50 shadow-lg hover:shadow-xl transition-all backdrop-blur-sm">
              <div className="flex items-center justify-center gap-3">
                <Info className="w-5 h-5" />
                <span className="text-lg font-medium">操作说明</span>
              </div>
            </div>
          </button>
        </div>

        <div className="mt-12 text-stone-400/60 text-sm">
          <p>驾驶你的复古飞艇，穿越漂浮岛屿</p>
          <p>完成送货任务，赚取金币</p>
        </div>
      </div>

      {showInstructions && (
        <div
          className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          onClick={() => setShowInstructions(false)}
        >
          <div
            className="bg-gradient-to-b from-stone-800 to-stone-900 rounded-2xl p-8 max-w-md border-2 border-amber-600/50 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2
              className="text-2xl font-bold text-amber-200 mb-6 text-center"
              style={{ fontFamily: "Georgia, serif" }}
            >
              操作说明
            </h2>

            <div className="space-y-4 text-stone-300">
              <div className="flex items-start gap-4">
                <div className="flex gap-1 mt-1">
                  <kbd className="px-2 py-1 bg-stone-700 rounded text-amber-300 font-mono text-sm">
                    W
                  </kbd>
                  <kbd className="px-2 py-1 bg-stone-700 rounded text-amber-300 font-mono text-sm">
                    S
                  </kbd>
                </div>
                <div>
                  <p className="text-amber-100 font-medium">前进 / 后退</p>
                  <p className="text-sm text-stone-400">控制螺旋桨推力</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex gap-1 mt-1">
                  <kbd className="px-2 py-1 bg-stone-700 rounded text-amber-300 font-mono text-sm">
                    A
                  </kbd>
                  <kbd className="px-2 py-1 bg-stone-700 rounded text-amber-300 font-mono text-sm">
                    D
                  </kbd>
                </div>
                <div>
                  <p className="text-amber-100 font-medium">左转 / 右转</p>
                  <p className="text-sm text-stone-400">控制方向舵转向</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex gap-1 mt-1">
                  <kbd className="px-2 py-1 bg-stone-700 rounded text-amber-300 font-mono text-sm">
                    Q
                  </kbd>
                  <kbd className="px-2 py-1 bg-stone-700 rounded text-amber-300 font-mono text-sm">
                    E
                  </kbd>
                </div>
                <div>
                  <p className="text-amber-100 font-medium">上升 / 下降</p>
                  <p className="text-sm text-stone-400">控制升降舵调整高度</p>
                </div>
              </div>

              <div className="mt-6 p-4 bg-amber-900/30 rounded-lg border border-amber-600/30">
                <p className="text-amber-200 text-sm">
                  💡 <strong>提示：</strong>注意风向！风力会影响你的飞行轨迹。
                  飞向绿色光柱的岛屿装货，然后飞向金色光柱的岛屿送货。
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowInstructions(false)}
              className="mt-6 w-full py-3 bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-600 hover:to-amber-500 text-amber-100 font-medium rounded-lg transition-all"
            >
              知道了
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
