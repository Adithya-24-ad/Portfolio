import React, { useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { Activity, ArrowDown, ArrowUpRight, CloudSun, ScanLine } from 'lucide-react';
import EmptyState from './EmptyState';
import Section from './Section';
import { profile } from '../utils/profile';

const projectArt = {
  sensor: { icon: Activity, label: 'SENSOR ARRAY', tokens: ['VIBRATION', 'SpO₂', 'MOISTURE'] },
  weather: { icon: CloudSun, label: 'FORECAST MODEL', tokens: ['INPUT', 'MODEL', 'OUTPUT'] },
  vision: { icon: ScanLine, label: 'VISION PIPELINE', tokens: ['IMAGE', 'FEATURES', 'DETECT'] },
};

function ProjectArtwork({ project }) {
  const reduceMotion = useReducedMotion();
  const art = projectArt[project.visual] || projectArt.sensor;
  const Icon = art.icon;

  return (
    <div className={`project-visual project-visual--${project.visual || 'sensor'}`} aria-hidden="true">
      <div className="project-visual__grid" />
      <motion.div
        className="project-visual__orbit project-visual__orbit--outer"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={reduceMotion ? undefined : { duration: 28, repeat: Infinity, ease: 'linear' }}
      >
        <span />
      </motion.div>
      <motion.div
        className="project-visual__orbit project-visual__orbit--inner"
        animate={reduceMotion ? undefined : { rotate: -360 }}
        transition={reduceMotion ? undefined : { duration: 19, repeat: Infinity, ease: 'linear' }}
      >
        <span />
      </motion.div>
      <motion.div
        className="project-visual__core"
        animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
        transition={reduceMotion ? undefined : { duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Icon size={34} strokeWidth={1.5} />
      </motion.div>
      <span className="project-visual__label">{art.label}</span>
      <div className="project-visual__tokens">
        {art.tokens.map((token, index) => (
          <span key={token}>
            <i>{String(index + 1).padStart(2, '0')}</i>
            {token}
          </span>
        ))}
      </div>
      <span className="project-visual__serial">AV / {String(profile.projects.indexOf(project) + 1).padStart(2, '0')}</span>
    </div>
  );
}

function ProjectCard({ project }) {
  const [expanded, setExpanded] = useState(false);
  const reduceMotion = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 160, damping: 22 });
  const springY = useSpring(rotateY, { stiffness: 160, damping: 22 });
  const detailsId = `project-${project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-details`;

  const tiltCard = (event) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    rotateX.set((0.5 - y) * 7);
    rotateY.set((x - 0.5) * 8);
    event.currentTarget.style.setProperty('--pointer-x', `${x * 100}%`);
    event.currentTarget.style.setProperty('--pointer-y', `${y * 100}%`);
  };

  const resetTilt = (event) => {
    rotateX.set(0);
    rotateY.set(0);
    event.currentTarget.style.setProperty('--pointer-x', '50%');
    event.currentTarget.style.setProperty('--pointer-y', '50%');
  };

  return (
    <motion.article
      className="project-card glass"
      style={{ rotateX: springX, rotateY: springY, transformPerspective: 1000 }}
      onPointerMove={tiltCard}
      onPointerLeave={resetTilt}
      whileHover={reduceMotion ? undefined : { y: -6 }}
      transition={{ type: 'spring', stiffness: 180, damping: 20 }}
    >
      <ProjectArtwork project={project} />
      <div className="project-card__content">
        <div className="project-card__meta">
          <span>PROJECT</span>
          <ArrowUpRight size={17} aria-hidden="true" />
        </div>
        <h3>{project.name}</h3>
        <p className="project-card__summary">{project.description}</p>
        <div className="project-card__tags" aria-label="Project topics">
          {project.tech.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <button
          className="focus-ring project-card__toggle"
          type="button"
          aria-expanded={expanded}
          aria-controls={detailsId}
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? 'Hide project notes' : 'Explore project'}
          <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
            <ArrowDown size={16} aria-hidden="true" />
          </motion.span>
        </button>
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              id={detailsId}
              className="project-card__details"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
            >
              <p>Project notes</p>
              <ul>
                {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <Section id="projects" eyebrow="Selected work" title="Small systems, built around meaningful signals.">
      {profile.projects.length ? (
        <div className="project-grid">
          {profile.projects.map((project) => <ProjectCard key={project.name} project={project} />)}
        </div>
      ) : (
        <EmptyState label="Project details" />
      )}
    </Section>
  );
}
