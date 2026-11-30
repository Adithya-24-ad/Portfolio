import React from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import Section from './Section';
import { profile } from '../utils/profile';

export default function Resume() {
  const skillGroups = [
    { label: 'Programming', items: profile.programmingLanguages },
    { label: 'Libraries', items: profile.frameworks },
    { label: 'Database', items: profile.databases },
    { label: 'Tools', items: profile.tools },
    { label: 'Core strengths', items: profile.softSkills },
  ];

  return (
    <Section id="resume" eyebrow="Resume" title="The full story, in one page.">
      <div className="resume-toolbar">
        <p>Resume preview · PDF version available</p>
        <div className="flex flex-wrap gap-3">
          <a
            className="focus-ring resume-action resume-action--secondary"
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
          >
            Open full screen
            <ArrowUpRight size={17} />
          </a>
          <a
            className="focus-ring resume-action resume-action--primary"
            href={profile.resumeUrl}
            download
          >
            Download PDF
            <Download size={17} />
          </a>
        </div>
      </div>
      <div className="resume-frame">
        <article className="resume-document" aria-label={`${profile.name} resume`}>
          <header className="resume-document__header">
            <div>
              <p className="resume-document__eyebrow">Curriculum vitae</p>
              <h3>{profile.name}</h3>
              <p className="resume-document__title">{profile.title}</p>
            </div>
            <address className="resume-document__contact">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
              <span>{profile.location}</span>
            </address>
          </header>

          <section className="resume-document__section">
            <h4>Profile</h4>
            <p>{profile.intro}</p>
          </section>

          <section className="resume-document__section">
            <h4>Technical and professional skills</h4>
            <div className="resume-document__skills">
              {skillGroups.map(({ label, items }) => (
                <p key={label}>
                  <strong>{label}:</strong> {items.join(', ')}
                </p>
              ))}
            </div>
          </section>

          <section className="resume-document__section">
            <h4>Experience</h4>
            {profile.internships.map((item) => (
              <div className="resume-document__entry" key={item.company}>
                <div className="resume-document__entry-heading">
                  <strong>{item.role}</strong>
                  <span>{item.start} – {item.end}</span>
                </div>
                <p className="resume-document__muted">{item.company}</p>
                <ul>
                  {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </div>
            ))}
          </section>

          <section className="resume-document__section">
            <h4>Selected projects</h4>
            {profile.projects.map((project) => (
              <div className="resume-document__entry" key={project.name}>
                <strong>{project.name}</strong>
                <p>{project.description}</p>
                <ul>
                  {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </div>
            ))}
          </section>

          <section className="resume-document__section">
            <h4>Education</h4>
            {profile.education.map((item) => (
              <div className="resume-document__entry" key={item.degree}>
                <div className="resume-document__entry-heading">
                  <strong>{item.degree}</strong>
                  <span>{item.status}</span>
                </div>
                <p className="resume-document__muted">{item.institution} · {item.location}</p>
              </div>
            ))}
          </section>

          <section className="resume-document__section">
            <h4>Certifications</h4>
            <ul className="resume-document__certifications">
              {profile.certifications.map(({ title, issuer }) => (
                <li key={title}><strong>{title}</strong> · {issuer}</li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </Section>
  );
}
