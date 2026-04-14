import { profile } from "../../shared/portfolio.js";

const stats = [
  ["3", "Signature projects"],
  ["5", "Core skills"],
  ["24/7", "Curiosity mode"],
  ["AI", "Product direction"]
];

export default function AboutBase() {
  return (
    <section id="about" className="section-shell overflow-hidden">
      <div className="grid-fade pointer-events-none absolute inset-0 opacity-60" />
      <div className="section-grid relative z-10">
        <div data-reveal>
          <span className="eyebrow">Base / About</span>
          <h2 className="section-title">Builder energy with an AI compass.</h2>
          <p className="mt-6 text-lg leading-8 text-slate-300">{profile.summary}</p>
          <p className="mt-5 text-base leading-7 text-slate-400">{profile.hirePitch}</p>
        </div>

        <div data-reveal className="grid gap-4 sm:grid-cols-2">
          {stats.map(([value, label]) => (
            <div key={label} className="glass-panel rounded p-6">
              <p className="font-display text-4xl font-black text-glow">{value}</p>
              <p className="mt-2 text-sm uppercase tracking-[0.18em] text-slate-400">{label}</p>
            </div>
          ))}
          <div className="glass-panel scanline relative overflow-hidden rounded p-6 sm:col-span-2">
            <p className="text-sm uppercase tracking-[0.24em] text-cyan">Core stack</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {profile.skills.map((skill) => (
                <span key={skill} className="rounded border border-white/[0.15] bg-white/10 px-4 py-2 text-sm font-bold text-white">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
