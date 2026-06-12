import { useGameStore } from "@/game/state";
import { GAME_CONFIG } from "@/game/config";

export function Gauges() {
  const airship = useGameStore((state) => state.airship);
  const wind = useGameStore((state) => state.wind);

  const speed = Math.sqrt(
    airship.velocity.x ** 2 + airship.velocity.y ** 2 + airship.velocity.z ** 2,
  );

  const speedPercent = Math.min(speed / GAME_CONFIG.AIRSHIP.MAX_SPEED, 1);
  const altitude = airship.position.y;
  const altitudePercent = Math.min(altitude / GAME_CONFIG.WORLD.MAX_HEIGHT, 1);

  const windAngle =
    Math.atan2(wind.direction.y, wind.direction.x) * (180 / Math.PI);

  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-8">
      <div className="bg-gradient-to-b from-stone-800/90 to-stone-900/90 backdrop-blur-sm rounded-xl p-4 border-2 border-amber-700/50 shadow-xl">
        <div className="text-amber-300 text-xs font-medium text-center mb-2 uppercase tracking-wider">
          速度
        </div>
        <div className="relative w-24 h-24">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="#44403c"
              strokeWidth="8"
            />
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="#fbbf24"
              strokeWidth="8"
              strokeDasharray={`${speedPercent * 264} 264`}
              strokeDashoffset="66"
              strokeLinecap="round"
              transform="rotate(135 50 50)"
            />
            {[...Array(7)].map((_, i) => {
              const angle = -135 + (i / 6) * 270;
              const rad = (angle * Math.PI) / 180;
              const x1 = 50 + 32 * Math.cos(rad);
              const y1 = 50 + 32 * Math.sin(rad);
              const x2 = 50 + 38 * Math.cos(rad);
              const y2 = 50 + 38 * Math.sin(rad);
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#78716c"
                  strokeWidth="2"
                />
              );
            })}
            <line
              x1="50"
              y1="50"
              x2={
                50 +
                30 * Math.cos(((-135 + speedPercent * 270) * Math.PI) / 180)
              }
              y2={
                50 +
                30 * Math.sin(((-135 + speedPercent * 270) * Math.PI) / 180)
              }
              stroke="#f59e0b"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="50" cy="50" r="6" fill="#78350f" />
            <circle cx="50" cy="50" r="3" fill="#fbbf24" />
          </svg>
          <div className="absolute bottom-4 left-0 right-0 text-center">
            <span
              className="text-yellow-300 text-lg font-bold"
              style={{ fontFamily: "Georgia, serif" }}
            >
              {Math.round(speed * 10)}
            </span>
            <span className="text-amber-400/70 text-xs ml-1">km/h</span>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-b from-stone-800/90 to-stone-900/90 backdrop-blur-sm rounded-xl p-4 border-2 border-amber-700/50 shadow-xl">
        <div className="text-amber-300 text-xs font-medium text-center mb-2 uppercase tracking-wider">
          高度
        </div>
        <div className="relative w-24 h-24">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="#44403c"
              strokeWidth="8"
            />
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="#60a5fa"
              strokeWidth="8"
              strokeDasharray={`${altitudePercent * 264} 264`}
              strokeDashoffset="66"
              strokeLinecap="round"
              transform="rotate(135 50 50)"
            />
            {[...Array(7)].map((_, i) => {
              const angle = -135 + (i / 6) * 270;
              const rad = (angle * Math.PI) / 180;
              const x1 = 50 + 32 * Math.cos(rad);
              const y1 = 50 + 32 * Math.sin(rad);
              const x2 = 50 + 38 * Math.cos(rad);
              const y2 = 50 + 38 * Math.sin(rad);
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#78716c"
                  strokeWidth="2"
                />
              );
            })}
            <line
              x1="50"
              y1="50"
              x2={
                50 +
                30 * Math.cos(((-135 + altitudePercent * 270) * Math.PI) / 180)
              }
              y2={
                50 +
                30 * Math.sin(((-135 + altitudePercent * 270) * Math.PI) / 180)
              }
              stroke="#3b82f6"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="50" cy="50" r="6" fill="#1e3a5f" />
            <circle cx="50" cy="50" r="3" fill="#60a5fa" />
          </svg>
          <div className="absolute bottom-4 left-0 right-0 text-center">
            <span
              className="text-blue-300 text-lg font-bold"
              style={{ fontFamily: "Georgia, serif" }}
            >
              {Math.round(altitude)}
            </span>
            <span className="text-blue-400/70 text-xs ml-1">m</span>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-b from-stone-800/90 to-stone-900/90 backdrop-blur-sm rounded-xl p-4 border-2 border-amber-700/50 shadow-xl">
        <div className="text-amber-300 text-xs font-medium text-center mb-2 uppercase tracking-wider">
          风向
        </div>
        <div className="relative w-24 h-24 flex items-center justify-center">
          <div className="absolute inset-2 rounded-full border-2 border-stone-600">
            <div className="absolute top-1 left-1/2 -translate-x-1/2 w-1 h-2 bg-stone-500" />
            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-2 bg-stone-500" />
            <div className="absolute left-1 top-1/2 -translate-y-1/2 w-2 h-1 bg-stone-500" />
            <div className="absolute right-1 top-1/2 -translate-y-1/2 w-2 h-1 bg-stone-500" />
          </div>
          <div
            className="w-1 h-10 bg-gradient-to-t from-emerald-500 to-emerald-300 rounded-full origin-bottom shadow-lg"
            style={{ transform: `rotate(${windAngle - 90}deg)` }}
          >
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-b-[8px] border-l-transparent border-r-transparent border-b-emerald-300" />
          </div>
          <div className="absolute bottom-6 text-emerald-300 text-sm font-bold">
            {Math.round(wind.strength)}
          </div>
          <div className="absolute bottom-1 text-emerald-400/70 text-[10px]">
            m/s
          </div>
        </div>
      </div>
    </div>
  );
}
