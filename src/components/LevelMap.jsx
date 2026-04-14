import { navLevels } from "../../shared/portfolio.js";
import { useAudioCue } from "../hooks/useAudioCue.js";

export default function LevelMap({ onNavigate, soundEnabled }) {
  const playCue = useAudioCue(soundEnabled);

  const handleNavigate = (section) => {
    playCue();
    onNavigate(section);
  };

  return (
    <nav className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-3xl -translate-x-1/2 rounded border border-white/[0.15] bg-void/70 p-2 shadow-neon backdrop-blur-2xl lg:bottom-auto lg:left-5 lg:top-1/2 lg:w-24 lg:-translate-x-0 lg:-translate-y-1/2">
      <div className="grid grid-cols-4 gap-2 lg:grid-cols-1">
        {navLevels.map((level, index) => (
          <button
            key={level.id}
            className="group relative min-h-16 rounded border border-white/10 bg-white/[0.06] p-2 text-left transition duration-300 hover:-translate-y-1 hover:border-cyan/60 hover:bg-cyan/10 lg:text-center"
            onClick={() => handleNavigate(level.section)}
            type="button"
          >
            <span className="mb-1 inline-grid h-7 w-7 place-items-center rounded border border-cyan/40 bg-cyan/10 text-xs font-black text-cyan group-hover:bg-cyan group-hover:text-void">
              {index + 1}
            </span>
            <span className="block text-xs font-black uppercase tracking-[0.16em] text-white">{level.label}</span>
            <span className="hidden text-[10px] text-slate-400 sm:block">{level.description}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
