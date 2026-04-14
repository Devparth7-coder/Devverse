import { useMemo, useState } from "react";
import { projects } from "../../shared/portfolio.js";
import PacmanCanvas from "./PacmanCanvas.jsx";
import { useAudioCue } from "../hooks/useAudioCue.js";

function ResumeAnalyzerDemo() {
  const keywords = ["React", "Python", "AI", "MySQL", "APIs", "UX"];

  return (
    <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="rounded border border-dashed border-cyan/[0.45] bg-cyan/10 p-5">
        <p className="text-xs uppercase tracking-[0.22em] text-cyan">Resume upload</p>
        <div className="mt-5 rounded bg-void/70 p-4">
          <div className="h-3 w-4/5 rounded bg-white/25" />
          <div className="mt-3 h-3 w-3/5 rounded bg-white/[0.15]" />
          <div className="mt-6 grid gap-2">
            {keywords.map((keyword) => (
              <div key={keyword} className="flex items-center justify-between rounded border border-white/10 bg-white/5 px-3 py-2 text-sm">
                <span>{keyword}</span>
                <span className="text-lime">matched</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="rounded border border-white/10 bg-white/[0.05] p-5">
        <p className="text-xs uppercase tracking-[0.22em] text-plasma">ATS score</p>
        <div className="mt-5 flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="grid h-32 w-32 place-items-center rounded-full border-[10px] border-cyan border-r-plasma text-center shadow-neon">
            <span className="font-display text-3xl font-black">86</span>
          </div>
          <div className="space-y-3 text-sm text-slate-300">
            <p>Strong project signal for AI and frontend roles.</p>
            <p>Improve by adding quantified outcomes and deployment metrics.</p>
            <p className="text-cyan">Role fit: Full-stack AI developer</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function StockPredictorDemo() {
  const points = useMemo(
    () => [
      [0, 78],
      [42, 70],
      [84, 58],
      [126, 62],
      [168, 38],
      [210, 44],
      [252, 24],
      [294, 30],
      [336, 18],
      [378, 26],
      [420, 12]
    ],
    []
  );
  const path = points.map(([x, y]) => `${x},${y}`).join(" ");

  return (
    <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="rounded border border-lime/30 bg-lime/10 p-5">
        <div className="mb-5 flex items-center justify-between">
          <p className="text-xs uppercase tracking-[0.22em] text-lime">Neural trend</p>
          <span className="rounded bg-lime/[0.15] px-3 py-1 text-sm text-lime">Bullish 72%</span>
        </div>
        <svg viewBox="0 0 420 100" className="h-56 w-full overflow-visible">
          <defs>
            <linearGradient id="stockGlow" x1="0" x2="1">
              <stop offset="0%" stopColor="#00e5ff" />
              <stop offset="50%" stopColor="#8cff9b" />
              <stop offset="100%" stopColor="#ff3df2" />
            </linearGradient>
          </defs>
          {[20, 40, 60, 80].map((line) => (
            <line key={line} x1="0" x2="420" y1={line} y2={line} stroke="rgba(255,255,255,0.08)" />
          ))}
          <polyline points={path} fill="none" stroke="url(#stockGlow)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            <animate attributeName="stroke-dasharray" from="0 700" to="700 0" dur="1.6s" fill="freeze" />
          </polyline>
          {points.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="#ffffff" />
          ))}
        </svg>
      </div>
      <div className="grid gap-3">
        {[
          ["Signal", "Momentum rising"],
          ["Confidence", "0.72"],
          ["Risk", "Medium"],
          ["Model note", "Use with research, not as financial advice"]
        ].map(([label, value]) => (
          <div key={label} className="rounded border border-white/10 bg-white/[0.06] p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{label}</p>
            <p className="mt-2 font-bold text-white">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectDashboard({ project }) {
  if (project.id === "resume") return <ResumeAnalyzerDemo />;
  if (project.id === "stocks") return <StockPredictorDemo />;
  return <PacmanCanvas />;
}

export default function ProjectLab({ soundEnabled }) {
  const [activeId, setActiveId] = useState(projects[0].id);
  const activeProject = projects.find((project) => project.id === activeId);
  const playCue = useAudioCue(soundEnabled);

  const setProject = (id) => {
    playCue();
    setActiveId(id);
  };

  return (
    <section id="projects" className="section-shell bg-[linear-gradient(180deg,#05060f_0%,#0a1022_52%,#05060f_100%)]">
      <div className="mx-auto max-w-7xl">
        <div data-reveal className="mb-10 max-w-3xl">
          <span className="eyebrow">Lab / Projects</span>
          <h2 className="section-title">Projects open like mission dashboards.</h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Each build is treated as an interactive artifact: what it does, why it matters, and how it feels in motion.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.86fr_1.14fr]">
          <div data-reveal className="grid gap-4">
            {projects.map((project) => (
              <button
                key={project.id}
                className={`group overflow-hidden rounded border p-0 text-left transition duration-300 hover:-translate-y-1 ${
                  activeId === project.id ? "border-cyan/70 bg-cyan/10 shadow-neon" : "border-white/10 bg-white/[0.05]"
                }`}
                onClick={() => setProject(project.id)}
                type="button"
              >
                <div className="grid grid-cols-[120px_1fr] sm:grid-cols-[170px_1fr]">
                  <img className="h-full min-h-32 w-full object-cover opacity-80 saturate-150 transition group-hover:scale-105" src={project.image} alt={`${project.name} preview`} loading="lazy" />
                  <div className="p-4">
                    <p className="text-xs uppercase tracking-[0.2em]" style={{ color: project.accent }}>
                      {project.type}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-black text-white">{project.name}</h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-300">{project.summary}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div data-reveal className="glass-panel rounded p-4 sm:p-6">
            <div className="mb-5 flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-cyan">Active dashboard</p>
                <h3 className="mt-2 font-display text-3xl font-black">{activeProject.name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{activeProject.dashboard}</p>
              </div>
              <div className="flex gap-2">
                <a className="btn-ghost px-4 py-2 text-xs" href={activeProject.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                {activeProject.live && (
                  <a className="btn-primary px-4 py-2 text-xs" href={activeProject.live} target="_blank" rel="noreferrer">
                    Live
                  </a>
                )}
              </div>
            </div>
            <ProjectDashboard project={activeProject} />
          </div>
        </div>
      </div>
    </section>
  );
}
