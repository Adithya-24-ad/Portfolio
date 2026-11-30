import React, { useState } from 'react';
import About from './components/About';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Skills from './components/Skills';
import { Achievements, Certifications } from './components/SimpleListSection';
import { Education, Experience } from './components/Timeline';
import { navItems } from './utils/profile';

const sectionComponents = {
  About,
  Skills,
  Projects,
  Experience,
  Education,
  Certifications,
  Achievements,
  Resume,
  Contact,
};

export default function App() {
  const [activeSection, setActiveSection] = useState('Overview');

  const navigateTo = (section) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const ActiveComponent = sectionComponents[activeSection];
  const activeIndex = navItems.indexOf(activeSection);

  const renderPathControls = () => {
    if (activeIndex < 0) return null;

    return (
      <nav className="path-controls" aria-label="Portfolio path controls">
        <div className="path-controls__meta">
          <span>Your path</span>
          <span>Step {activeIndex + 1} of {navItems.length}</span>
        </div>
        <div
          className="path-controls__track"
          role="progressbar"
          aria-label="Portfolio path progress"
          aria-valuemin={1}
          aria-valuemax={navItems.length}
          aria-valuenow={activeIndex + 1}
        >
          <span style={{ width: `${((activeIndex + 1) / navItems.length) * 100}%` }} />
        </div>
        <div className="path-controls__actions">
          <button
            className="path-control path-control--back"
            onClick={() => navigateTo(activeIndex === 0 ? 'Overview' : navItems[activeIndex - 1])}
          >
            <span aria-hidden="true">←</span>
            {activeIndex === 0 ? 'Overview' : navItems[activeIndex - 1]}
          </button>
          <button
            className="path-control path-control--next"
            onClick={() => navigateTo(navItems[(activeIndex + 1) % navItems.length])}
          >
            {activeIndex === navItems.length - 1 ? 'Back to About' : navItems[activeIndex + 1]}
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </nav>
    );
  };

  return (
    <div className="app-shell">
      <CustomCursor />
      <Navbar activeSection={activeSection} onNavigate={navigateTo} />
      <main className="portfolio-stage">
        <div
          key={activeSection}
          className="stage-content"
        >
          {ActiveComponent ? <ActiveComponent /> : <Hero onNavigate={navigateTo} />}
          {renderPathControls()}
        </div>
      </main>
      <Footer />
    </div>
  );
}
