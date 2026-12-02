import React from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import {
  Activity,
  ArrowDown,
  ArrowRight,
  BrainCircuit,
  Database,
  FileDown,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { useTypewriter } from '../hooks/useTypewriter';
import { profile } from '../utils/profile';

const typeWords = ['Data Science', 'Predictive Analytics', 'Computer Vision'];

function OrbitScene() {
  const reduceMotion = useReducedMotion();
  const animate = reduceMotion ? undefined : { rotate: 360 };
  const slowOrbit = reduceMotion ? undefined : { duration: 32, repeat: Infinity, ease: 'linear' };
  const fastOrbit = reduceMotion ? undefined : { duration: 22, repeat: Infinity, ease: 'linear' };

  return (
    <div className="orbit-scene" aria-hidden="true">
      <div className="orbit-scene__grid" />
      <motion.div className="orbit-track orbit-track--outer" animate={animate} transition={slowOrbit}>
        <span className="orbit-node orbit-node--lime" />
      </motion.div>
      <motion.div
        className="orbit-track orbit-track--inner"
        animate={reduceMotion ? undefined : { rotate: -360 }}
        transition={fastOrbit}
      >
        <span className="orbit-node orbit-node--coral" />
      </motion.div>
      <motion.div
        className="orbit-core"
        animate={reduceMotion ? undefined : { y: [0, -8, 0], z: [54, 68, 54], rotate: [0, 3, 0] }}
        transition={reduceMotion ? undefined : { duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <BrainCircuit size={42} strokeWidth={1.4} />
      </motion.div>
      <motion.div className="orbit-float orbit-float--data" animate={reduceMotion ? undefined : { y: [0, -7, 0], z: [24, 34, 24] }} transition={reduceMotion ? undefined : { duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
        <Database size={16} />
        <span>DATA</span>
      </motion.div>
      <motion.div className="orbit-float orbit-float--signal" animate={reduceMotion ? undefined : { y: [0, 6, 0], z: [42, 30, 42] }} transition={reduceMotion ? undefined : { duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}>
        <Activity size={16} />
        <span>SIGNAL</span>
      </motion.div>
      <span className="orbit-scene__index">FIELD STUDY / 01</span>
      <span className="orbit-scene__caption">From raw signals to useful insight</span>
    </div>
  );
}

export default function Hero({ onNavigate }) {
  const typed = useTypewriter(typeWords);
  const reduceMotion = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 120, damping: 20 });
  const springY = useSpring(rotateY, { stiffness: 120, damping: 20 });

  const tiltCard = (event) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    rotateX.set((0.5 - y) * 8);
    rotateY.set((x - 0.5) * 10);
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
    <section className="hero-stage relative flex min-h-screen items-center overflow-hidden bg-mesh px-5 pb-16 pt-32 sm:px-8 lg:px-10">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.045)_1px,transparent_1px)] bg-[size:72px_72px] opacity-20" />
      <motion.div
        className="absolute right-10 top-28 hidden h-72 w-72 rounded-full border border-accent-300/20 lg:block"
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        aria-hidden="true"
      />
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.35 }}
        >
          <p className="hero-kicker mb-5 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold">
            <span className="hero-kicker__pulse" aria-hidden="true" />
            {profile.title}
          </p>
          <h1 className="max-w-4xl text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
            {profile.name}
            <span className="mt-3 block min-h-[1.2em] text-gradient">{typed}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              className="focus-ring action-primary inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-bold transition hover:-translate-y-0.5"
              href={`mailto:${profile.email}`}
            >
              <Mail size={18} />
              Start a conversation
            </a>
            <button
              className="focus-ring inline-flex items-center gap-2 rounded-md border border-white/20 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
              onClick={() => onNavigate('Projects')}
            >
              Explore projects
              <ArrowRight size={17} />
            </button>
            <a
              className="focus-ring inline-flex items-center gap-2 rounded-md border border-white/20 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
              href={profile.socials.find((item) => item.label === 'GitHub')?.url}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={18} />
              GitHub
            </a>
            {profile.resumeUrl && (
              <button
                className="focus-ring inline-flex items-center gap-2 rounded-md border border-accent-300/35 px-5 py-3 text-sm font-bold text-accent-100 transition hover:-translate-y-0.5 hover:bg-accent-300/10"
                onClick={() => onNavigate('Resume')}
              >
                <FileDown size={18} />
                View resume
              </button>
            )}
          </div>
          <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-200">
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} className="text-accent-300" />
              {profile.location}
            </span>
            <a className="inline-flex items-center gap-2 hover:text-white" href={profile.socials[0].url}>
              <Linkedin size={16} className="text-accent-300" />
              LinkedIn
            </a>
          </div>
          <div className="hero-path mt-10">
            <p className="hero-path__label">Choose your path</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {[
                { label: 'My story', section: 'About', number: '01' },
                { label: 'What I do', section: 'Skills', number: '02' },
                { label: 'Selected work', section: 'Projects', number: '03' },
              ].map((item) => (
                <button
                  className="focus-ring hero-path__link"
                  key={item.section}
                  onClick={() => onNavigate(item.section)}
                >
                  <span>{item.number}</span>
                  <strong>{item.label}</strong>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          className="hero-card glass relative min-h-[520px] overflow-hidden rounded-lg p-6 sm:p-8"
          style={{ rotateX: springX, rotateY: springY, transformPerspective: 1200 }}
          onPointerMove={tiltCard}
          onPointerLeave={resetTilt}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="hero-card__accent absolute inset-x-0 top-0 h-1" />
          <div className="hero-card__header">
            <span>Applied intelligence</span>
            <span>01 — 03</span>
          </div>
          <OrbitScene />
          <div className="hero-card__currently absolute bottom-6 left-6 right-6 rounded-lg p-4 text-sm text-slate-200">
            <p className="font-semibold text-white">Currently studying</p>
            <p className="mt-1">
              {profile.education[0].degree} · {profile.education[0].status}
            </p>
          </div>
        </motion.div>
      </div>
      <button
        className="focus-ring hero-discover absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] sm:inline-flex"
        onClick={() => onNavigate('About')}
      >
        Discover the story
        <ArrowDown size={15} />
      </button>
    </section>
  );
}
