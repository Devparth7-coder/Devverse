export default function ContactSpace() {
  return (
    <section id="contact" className="section-shell bg-[linear-gradient(180deg,#05060f_0%,#08111f_100%)]">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
        <div data-reveal>
          <span className="eyebrow">Space / Contact</span>
          <h2 className="section-title">Ready for the next mission.</h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Bring Dev Parth into teams building intelligent tools, immersive web products, data-backed dashboards, and practical AI workflows.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a className="btn-primary" href="https://github.com/Devparth7-coder" target="_blank" rel="noreferrer">
              View GitHub
            </a>
            <a className="btn-ghost" href="https://github.com/Devparth7-coder" target="_blank" rel="noreferrer">
              GitHub Orbit
            </a>
          </div>
        </div>

        <div data-reveal className="glass-panel rounded p-6">
          <p className="text-xs uppercase tracking-[0.22em] text-cyan">Transmission packet</p>
          <div className="mt-6 space-y-4">
            {[
              ["Focus", "AI-powered full-stack web apps"],
              ["Languages", "JavaScript, Python, HTML, CSS, MySQL"],
              ["Strength", "Turning ideas into polished interactive demos"],
              ["Signal", "Practical, curious, and production-minded"]
            ].map(([label, value]) => (
              <div key={label} className="rounded border border-white/10 bg-white/[0.05] p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{label}</p>
                <p className="mt-2 font-semibold text-white">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
