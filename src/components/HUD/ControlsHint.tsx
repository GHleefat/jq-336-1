import { Keyboard } from "lucide-react";

export function ControlsHint() {
  return (
    <div className="absolute bottom-6 right-6 z-20">
      <div className="bg-stone-900/80 backdrop-blur-sm rounded-lg px-4 py-3 border border-stone-700/50">
        <div className="flex items-center gap-2 mb-2">
          <Keyboard className="w-4 h-4 text-amber-400" />
          <span className="text-amber-200 text-xs font-medium uppercase tracking-wider">
            操作说明
          </span>
        </div>
        <div className="space-y-1 text-xs text-stone-300">
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              <kbd className="px-1.5 py-0.5 bg-stone-700 rounded text-amber-200 font-mono">
                W
              </kbd>
              <kbd className="px-1.5 py-0.5 bg-stone-700 rounded text-amber-200 font-mono">
                S
              </kbd>
            </div>
            <span>前进/后退</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              <kbd className="px-1.5 py-0.5 bg-stone-700 rounded text-amber-200 font-mono">
                A
              </kbd>
              <kbd className="px-1.5 py-0.5 bg-stone-700 rounded text-amber-200 font-mono">
                D
              </kbd>
            </div>
            <span>左右转向</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              <kbd className="px-1.5 py-0.5 bg-stone-700 rounded text-amber-200 font-mono">
                Q
              </kbd>
              <kbd className="px-1.5 py-0.5 bg-stone-700 rounded text-amber-200 font-mono">
                E
              </kbd>
            </div>
            <span>上升/下降</span>
          </div>
        </div>
      </div>
    </div>
  );
}
