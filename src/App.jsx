import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AboutBase from "./components/AboutBase.jsx";
import Chatbot from "./components/Chatbot.jsx";
import ContactSpace from "./components/ContactSpace.jsx";
import CursorGlow from "./components/CursorGlow.jsx";
import LevelMap from "./components/LevelMap.jsx";
import LoadingScreen from "./components/LoadingScreen.jsx";
import ProjectLab from "./components/ProjectLab.jsx";
import SkillArena from "./components/SkillArena.jsx";
import SoundToggle from "./components/SoundToggle.jsx";

gsap.registerPlugin(ScrollTrigger);

const DevVerseScene = lazy(() => import("./components/DevVerseScene.jsx"));

export default function App() {
  const [loading, setLoading] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 2300);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (loading) return;

    const context = gsap.context(() => {
      gsap.from("[data-hero-kicker], [data-hero-title], [data-hero-copy], [data-hero-actions]", {
        y: 34,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.12
      });

      gsap.utils.toArray("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          y: 42,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 84%"
          }
        });
      });
    }, heroRef);

    return () => context.revert();
  }, [loading]);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main ref={heroRef} className="min-h-screen overflow-x-hidden bg-void text-white">
      {loading && <LoadingScreen />}
      <CursorGlow />
      <SoundToggle enabled={soundEnabled} onToggle={() => setSoundEnabled((value) => !value)} />
      <LevelMap onNavigate={scrollToSection} soundEnabled={soundEnabled} />

      <section id="home" className="relative min-h-screen overflow-hidden">
        <Suspense fallback={<div className="absolute inset-0 bg-void" />}>
          <DevVerseScene />
        </Suspense>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,229,255,0.2),transparent_28%),radial-gradient(circle_at_80%_10%,rgba(255,61,242,0.18),transparent_24%),linear-gradient(180deg,rgba(5,6,15,0.1)_0%,rgba(5,6,15,0.72)_86%,#05060f_100%)]" />
        <div className="relative z-10 flex min-h-screen items-center px-5 pb-24 pt-24 sm:px-8 lg:px-16">
          <div className="max-w-5xl">
            <p data-hero-kicker className="mb-5 inline-flex rounded border border-cyan/40 bg-cyan/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-cyan">
              Dev Parth / AI + Full Stack
            </p>
            <h1 data-hero-title className="max-w-5xl font-display text-5xl font-black leading-tight sm:text-7xl lg:text-8xl">
              Welcome to <span className="text-glow">DevVerse</span>
            </h1>
            <p data-hero-copy className="mt-6 max-w-2xl text-base leading-8 text-slate-200 sm:text-xl">
              Explore AI products, market experiments, arcade logic, and a portfolio guide trained on Dev's real project universe.
            </p>
            <div data-hero-actions className="mt-8 flex flex-wrap gap-4">
              <button className="btn-primary" onClick={() => scrollToSection("projects")}>
                Enter Project Lab
              </button>
              <button className="btn-ghost" onClick={() => scrollToSection("about")}>
                Start at Base
              </button>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 z-10 h-16 w-px -translate-x-1/2 overflow-hidden bg-white/10">
          <div className="scroll-pulse h-8 w-px bg-cyan" />
        </div>
      </section>

      <AboutBase />
      <ProjectLab soundEnabled={soundEnabled} />
      <SkillArena />
      <ContactSpace />
      <Chatbot />
    </main>
  );
}
