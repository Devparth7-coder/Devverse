export default function SoundToggle({ enabled, onToggle }) {
  return (
    <button
      className="fixed right-4 top-4 z-40 rounded border border-white/[0.15] bg-white/10 px-3 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white backdrop-blur-xl transition hover:border-cyan/60 hover:text-cyan"
      onClick={onToggle}
      type="button"
      aria-pressed={enabled}
    >
      Sound {enabled ? "On" : "Off"}
    </button>
  );
}
