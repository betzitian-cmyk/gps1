import { Timer, Navigation } from 'lucide-react';
import Speedometer from './Speedometer';

interface MetricsGridProps {
  maxSpeed: number;
  avgSpeed: number;
  tripDuration: number;
  distance: number;
  units: 'kmh' | 'mph';
  theme: 'dark' | 'light';
  speed: number | null;
  warningSpeed: number;
  compassDir: string;
}

export default function MetricsGrid({
  tripDuration,
  distance,
  units,
  theme,
  speed,
  warningSpeed,
  compassDir,
}: MetricsGridProps) {
  const formatDistance = (km: number) => {
    if (units === 'mph') return `${(km * 0.621371).toFixed(2)} mi`;
    return `${km.toFixed(2)} km`;
  };

  const formatTime = (totalSeconds: number) => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    const pad = (num: number) => String(num).padStart(2, '0');
    return hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
  };

  const cardBg = theme === 'light'
    ? 'bg-white/80 border-zinc-200/80 shadow-sm shadow-zinc-200/20'
    : 'bg-zinc-900/40 border-white/5 shadow-2xl shadow-black/40';

  const iconBg = theme === 'light' ? 'bg-zinc-100' : 'bg-white/5';

  return (
    <div 
      className="grid gap-4 w-full items-stretch" 
      style={{ gridTemplateColumns: '45% 55%' }}
    >
      {/* Left Column: Distance and Trip Time stacked */}
      <div className="flex flex-col gap-4 h-full justify-between">
        {/* Distance Card */}
        <div className={`p-5 rounded-[2rem] border backdrop-blur-xl flex flex-col justify-center gap-1.5 transition-all ${cardBg} flex-1 min-h-[110px]`}>
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-xl ${iconBg} text-purple-500`}>
              <Navigation className="h-4 w-4" />
            </div>
            <span className={`text-[10px] font-mono tracking-wider uppercase ${
              theme === 'light' ? 'text-zinc-400 font-semibold' : 'text-white/30'
            }`}>Distance</span>
          </div>
          <span className={`text-xl font-black tracking-tight mt-1.5 ml-1 ${
            theme === 'light' ? 'text-zinc-800' : 'text-white/90'
          }`}>{formatDistance(distance)}</span>
        </div>

        {/* Trip Time Card */}
        <div className={`p-5 rounded-[2rem] border backdrop-blur-xl flex flex-col justify-center gap-1.5 transition-all ${cardBg} flex-1 min-h-[110px]`}>
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-xl ${iconBg} text-sky-500`}>
              <Timer className="h-4 w-4" />
            </div>
            <span className={`text-[10px] font-mono tracking-wider uppercase ${
              theme === 'light' ? 'text-zinc-400 font-semibold' : 'text-white/30'
            }`}>Trip Time</span>
          </div>
          <span className={`text-xl font-black tracking-tight mt-1.5 ml-1 ${
            theme === 'light' ? 'text-zinc-800' : 'text-white/90'
          }`}>{formatTime(tripDuration)}</span>
        </div>
      </div>

      {/* Right Column: Speedometer Component */}
      <div className={`p-5 rounded-[2rem] border backdrop-blur-xl flex justify-center items-center h-full transition-all ${cardBg}`}>
        <Speedometer
          speed={speed}
          units={units}
          warningSpeed={warningSpeed}
          compassDir={compassDir}
          theme={theme}
          isCompact={true}
        />
      </div>
    </div>
  );
}
