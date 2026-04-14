import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setProgress((value) => Math.min(100, value + Math.ceil(Math.random() * 14)));
    }, 150);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-void">
      <div className="absolute inset-0 bg-scan-lines bg-[length:34px_34px] opacity-30" />
      <div className="relative flex w-[min(88vw,440px)] flex-col items-center text-center">
        <div className="loading-ring mb-7 h-24 w-24 rounded-full border border-cyan/20 border-t-cyan shadow-neon" />
        <p className="font-display text-3xl font-black text-glow">DEVVERSE</p>
        <p className="mt-3 text-sm uppercase tracking-[0.32em] text-slate-400">Initializing orbit</p>
        <div className="mt-8 h-2 w-full overflow-hidden rounded bg-white/10">
          <div
            className="h-full rounded bg-gradient-to-r from-cyan via-plasma to-lime transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-3 text-xs text-cyan">{progress}%</p>
      </div>
    </div>
  );
}
