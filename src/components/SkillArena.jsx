import { useMemo, useState } from "react";
import { skillTree } from "../../shared/portfolio.js";

function polarPoint(center, radius, index, total) {
  const angle = -Math.PI / 2 + (Math.PI * 2 * index) / total;
  return [center + Math.cos(angle) * radius, center + Math.sin(angle) * radius];
}

function RadarChart({ activeGroup }) {
  const center = 150;
  const maxRadius = 112;
  const points = activeGroup.nodes
    .map((node, index) => {
      const [x, y] = polarPoint(center, (node.value / 100) * maxRadius, index, activeGroup.nodes.length);
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg viewBox="0 0 300 300" className="mx-auto h-full min-h-72 w-full max-w-md">
      {[0.25, 0.5, 0.75, 1].map((ring) => (
        <polygon
          key={ring}
          points={activeGroup.nodes
            .map((_, index) => polarPoint(center, maxRadius * ring, index, activeGroup.nodes.length).join(","))
            .join(" ")}
          fill="none"
          stroke="rgba(255,255,255,0.12)"
        />
      ))}
      {activeGroup.nodes.map((node, index) => {
        const [x, y] = polarPoint(center, maxRadius + 24, index, activeGroup.nodes.length);
        return (
          <text key={node.label} x={x} y={y} textAnchor="middle" dominantBaseline="middle" fill="white" fontSize="11" fontWeight="700">
            {node.label}
          </text>
        );
      })}
      <polygon points={points} fill={`${activeGroup.color}30`} stroke={activeGroup.color} strokeWidth="3" />
      {activeGroup.nodes.map((node, index) => {
        const [x, y] = polarPoint(center, (node.value / 100) * maxRadius, index, activeGroup.nodes.length);
        return <circle key={node.label} cx={x} cy={y} r="5" fill={activeGroup.color} />;
      })}
    </svg>
  );
}

export default function SkillArena() {
  const [activeCategory, setActiveCategory] = useState(skillTree[0].category);
  const activeGroup = useMemo(
    () => skillTree.find((group) => group.category === activeCategory) || skillTree[0],
    [activeCategory]
  );

  return (
    <section id="skills" className="section-shell overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_38%,rgba(140,255,155,0.13),transparent_25rem),radial-gradient(circle_at_76%_44%,rgba(255,61,242,0.13),transparent_27rem)]" />
      <div className="section-grid relative z-10">
        <div data-reveal>
          <span className="eyebrow">Arena / Skills</span>
          <h2 className="section-title">A skill tree built for shipping.</h2>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            Frontend polish, backend APIs, AI integration, and data-aware tooling come together in Dev's strongest work.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {skillTree.map((group) => (
              <button
                key={group.category}
                className={`rounded border p-4 text-left transition duration-300 hover:-translate-y-1 ${
                  activeCategory === group.category ? "border-cyan/70 bg-cyan/10" : "border-white/10 bg-white/[0.05]"
                }`}
                onMouseEnter={() => setActiveCategory(group.category)}
                onClick={() => setActiveCategory(group.category)}
                type="button"
              >
                <span className="text-xs uppercase tracking-[0.2em]" style={{ color: group.color }}>
                  {group.category}
                </span>
                <p className="mt-2 text-sm text-slate-300">{group.nodes.map((node) => node.label).join(" / ")}</p>
              </button>
            ))}
          </div>
        </div>

        <div data-reveal className="glass-panel rounded p-5">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-xs uppercase tracking-[0.22em] text-cyan">Radar sync</p>
            <p className="font-display text-xl font-black" style={{ color: activeGroup.color }}>
              {activeGroup.category}
            </p>
          </div>
          <RadarChart activeGroup={activeGroup} />
          <div className="grid gap-3 sm:grid-cols-2">
            {activeGroup.nodes.map((node) => (
              <div key={node.label} className="rounded border border-white/10 bg-white/[0.05] p-3">
                <div className="flex justify-between text-sm">
                  <span>{node.label}</span>
                  <span>{node.value}</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded bg-white/10">
                  <div className="h-full rounded" style={{ width: `${node.value}%`, background: activeGroup.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
