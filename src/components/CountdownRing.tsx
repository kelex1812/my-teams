export default function CountdownRing({ days, hours, teamColor }: { days: number; hours: number; teamColor: string }) {
  const totalHours = days * 24 + hours;
  const progress = Math.min(totalHours / 720, 1); // 30 days = 720 hours

  const radius = 24;
  const strokeWidth = 3;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <div className="relative w-14 h-14">
      <svg className="w-14 h-14 transform -rotate-90" viewBox="0 0 56 56">
        <circle
          cx="28"
          cy="28"
          r={radius}
          fill="none"
          stroke="#1e293b"
          strokeWidth={strokeWidth}
        />
        <circle
          cx="28"
          cy="28"
          r={radius}
          fill="none"
          stroke={teamColor}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="text-sm font-bold text-white leading-none">{days}</div>
          <div className="text-[9px] text-slate-400 leading-none">days</div>
        </div>
      </div>
    </div>
  );
}
