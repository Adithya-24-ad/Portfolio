import React from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { navItems, profile } from '../utils/profile';

export default function Navbar({ activeSection, onNavigate }) {
  const [open, setOpen] = useState(false);

  const goTo = (item) => {
    onNavigate(item);
    setOpen(false);
  };

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-40 px-4 pt-4"
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15 }}
    >
      <nav className="glass site-nav mx-auto flex max-w-7xl items-center justify-between rounded-lg px-4 py-3">
        <button
          className="focus-ring brand-mark text-left text-sm font-bold text-white"
          onClick={() => goTo('Overview')}
          aria-label={`${profile.name}, back to overview`}
        >
          <span className="brand-mark__dot" aria-hidden="true" />
          {profile.name}
        </button>
        <div className="nav-path hidden items-center gap-1 lg:flex" aria-label="Portfolio sections">
          {navItems.map((item) => (
            <button
              key={item}
              className={`focus-ring nav-path__item rounded-md px-3 py-2 text-sm font-medium transition ${
                activeSection === item ? 'nav-path__item--active' : ''
              }`}
              onClick={() => goTo(item)}
              aria-current={activeSection === item ? 'page' : undefined}
            >
              {item}
            </button>
          ))}
        </div>
        <button
          className="focus-ring rounded-md border border-white/10 p-2 text-slate-200 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {open && (
        <div className="glass mobile-nav mx-auto mt-2 grid max-w-7xl gap-1 rounded-lg p-2 lg:hidden">
          <button
            className={`focus-ring rounded-md px-3 py-3 text-left text-sm font-medium ${
              activeSection === 'Overview' ? 'nav-path__item--active' : 'text-slate-200'
            }`}
            onClick={() => goTo('Overview')}
            aria-current={activeSection === 'Overview' ? 'page' : undefined}
          >
            Overview
          </button>
          {navItems.map((item) => (
            <button
              key={item}
              className={`focus-ring rounded-md px-3 py-3 text-left text-sm font-medium ${
                activeSection === item ? 'nav-path__item--active' : 'text-slate-200'
              }`}
              onClick={() => goTo(item)}
              aria-current={activeSection === item ? 'page' : undefined}
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </motion.header>
  );
}
