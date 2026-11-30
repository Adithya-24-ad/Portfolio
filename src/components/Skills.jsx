import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Code2, Database, Layers3, UsersRound } from 'lucide-react';
import Section from './Section';
import { fadeUp } from '../utils/animation';
import { profile } from '../utils/profile';

function SkillCard({ group, index }) {
  const Icon = group.icon;

  return (
    <motion.article
      variants={fadeUp}
      className="skill-card glass"
      whileHover={{ y: -5, rotateX: 2 }}
      transition={{ type: 'spring', stiffness: 190, damping: 20 }}
    >
      <div className="skill-card__topline">
        <span>0{index + 1} / FIELD</span>
        <Icon size={20} aria-hidden="true" />
      </div>
      <h3>{group.title}</h3>
      <p className="skill-card__descriptor">{group.description}</p>
      {group.items.length ? (
        <div className="skill-card__items">
          {group.items.map((item, itemIndex) => (
            <motion.span
              key={item}
              whileHover={{ y: -3, scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 300, damping: 18 }}
            >
              <i>{String(itemIndex + 1).padStart(2, '0')}</i>
              {item}
            </motion.span>
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-400">Verified details not available yet.</p>
      )}
      <div className="skill-card__orb" aria-hidden="true">
        <span />
      </div>
    </motion.article>
  );
}

export default function Skills() {
  const groups = [
    {
      title: 'Programming',
      description: 'Languages used for analysis and problem-solving.',
      icon: Code2,
      items: profile.programmingLanguages,
    },
    {
      title: 'Libraries',
      description: 'Core tools for working with data.',
      icon: Layers3,
      items: profile.frameworks,
    },
    {
      title: 'Querying',
      description: 'Retrieval and query optimization with SQL.',
      icon: Database,
      items: profile.databases,
    },
    {
      title: 'Visualization',
      description: 'Dashboard design and data visualization.',
      icon: BarChart3,
      items: profile.tools,
    },
    {
      title: 'How I work',
      description: 'The collaborative habits behind each project.',
      icon: UsersRound,
      items: profile.softSkills,
    },
  ];

  return (
    <Section id="skills" eyebrow="Capabilities" title="A practical toolkit for data-led work.">
      <div className="skill-grid">
        {groups.map((group, index) => <SkillCard key={group.title} group={group} index={index} />)}
      </div>
    </Section>
  );
}
