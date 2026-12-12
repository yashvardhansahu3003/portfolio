import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechStackSection from './components/TechStackSection';
import OperatingBaseMap from './components/OperatingBaseMap';
import ProjectsSection from './components/ProjectsSection';
import CertificatesSection from './components/CertificatesSection';
import SantaBaseScene from './components/SantaBaseScene';
import Footer from './components/Footer';
import SnowfallCanvas from './components/SnowfallCanvas';
import SkyBackdrop from './components/SkyBackdrop';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = window.localStorage.getItem('portfolio-theme');
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [snowEnabled, setSnowEnabled] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Sync Tailwind dark class and persist theme preference
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [theme]);

  // Track vertical scroll progress [0..1] for Morning -> Evening / Evening -> Night sky
  useEffect(() => {
    let frameId = null;

    const updateScroll = () => {
      frameId = null;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const next = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      setScrollProgress(next);
    };

    const handleScroll = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const isEveningZone = theme === 'dark' || scrollProgress > 0.68;

  return (
    <div className="relative min-h-screen text-slate-900 dark:text-[#F8FAFC]">
      {/* Scroll-Driven Sky: Morning->Evening (Light) | Evening->Night (Dark) */}
      <SkyBackdrop theme={theme} scrollProgress={scrollProgress} />

      {/* Cursor-Avoiding Interactive Snowfall */}
      <SnowfallCanvas enabled={snowEnabled} theme={theme} />

      {/* Main Content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar
          theme={theme}
          onChangeTheme={setTheme}
          snowEnabled={snowEnabled}
          onToggleSnow={() => setSnowEnabled((prev) => !prev)}
        />
        <main className="flex-1">
          <Hero />
          <TechStackSection />
          <OperatingBaseMap />
          <ProjectsSection />
          <CertificatesSection isEveningZone={isEveningZone} />
        </main>
        <SantaBaseScene />
        <Footer />
      </div>
    </div>
  );
}
