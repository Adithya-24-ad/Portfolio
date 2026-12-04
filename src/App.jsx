import React, { useEffect, useState } from 'react';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import Resume from './components/Resume';
import ScrollProgress from './components/ScrollProgress';
import Skills from './components/Skills';
import { Achievements, Certifications } from './components/SimpleListSection';
import { Education, Experience } from './components/Timeline';
import { navItems } from './utils/profile';

export default function App() {
  const [activeSection, setActiveSection] = useState('Home');

  const navigateTo = (section) => {
    const target = document.getElementById(section.toLowerCase());
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: Math.max(0, top - 96), behavior: 'smooth' });
  };

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.toLowerCase()))
      .filter(Boolean);

    const observer = new window.IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visibleSections[0]) {
          setActiveSection(visibleSections[0].target.id[0].toUpperCase() + visibleSections[0].target.id.slice(1));
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: [0, 0.15, 0.35, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="app-shell">
      <ScrollProgress />
      <Navbar activeSection={activeSection} onNavigate={navigateTo} />
      <main>
        <Hero onNavigate={navigateTo} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Achievements />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
