import { useState } from 'react';
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MoveUpRight,
} from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { experience, profile, projects, skillGroups } from '../data/portfolio.js';
import { Reveal } from './Reveal.jsx';

export function SectionHeading({ index, eyebrow, title, note, id }) {
  return (
    <div className="section-heading">
      <Reveal className="section-heading-copy">
        <p className="section-eyebrow mono"><span>{index}</span> / {eyebrow}</p>
        <h2 id={id}>{title}</h2>
      </Reveal>
      {note && <Reveal className="section-note mono" delay={0.08}>{note}</Reveal>}
    </div>
  );
}

export function About() {
  return (
    <section className="content-section about-section" id="about" aria-labelledby="about-title">
      <div className="page-shell">
        <SectionHeading id="about-title" index="01" eyebrow="A little about me" title={<>From circuits<br /><span>to software.</span></>} />
        <div className="about-grid">
          <Reveal className="about-copy">
            <p>
              I’m <strong>Vikash Raj</strong>, an Electronics and Communication Engineering
              graduate with a growing focus on software engineering, frontend development and
              problem-solving.
            </p>
            <p>
              My engineering background and professional experience at TCS shaped how I
              approach technology: stay curious, think things through, and make useful
              experiences with care.
            </p>
            <a className="inline-link" href="#experience">
              A bit of my journey <ArrowRight size={16} aria-hidden="true" />
            </a>
          </Reveal>
          <div className="about-aside">
            <Reveal className="education-card" delay={0.1}>
              <div className="education-card-top">
                <span className="education-icon">E</span>
                <span className="mono">EDUCATION / 01</span>
              </div>
              <div>
                <p className="education-degree">B.Tech</p>
                <h3>Electronics and Communication Engineering</h3>
                <p className="education-institution">Puducherry Technological University</p>
              </div>
              <span className="education-orbit" aria-hidden="true" />
            </Reveal>
            <Reveal className="engineering-method" delay={0.18}>
              <div className="method-heading">
                <span className="mono">A PRACTICAL APPROACH</span>
                <span className="method-status"><i /> ITERATIVE</span>
              </div>
              <div className="method-steps">
                <span><i>01</i> Understand</span>
                <span><i>02</i> Decompose</span>
                <span><i>03</i> Build & test</span>
                <span><i>04</i> Refine</span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="content-section skills-section" id="skills" aria-labelledby="skills-title">
      <div className="page-shell">
        <SectionHeading
          index="02"
          id="skills-title"
          eyebrow="Tools of the trade"
          title={<>A practical toolkit.<br /><span>Always in progress.</span></>}
          note="Skills grow through practice. Here’s what I’ve been learning and building with."
        />
        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <Reveal
              key={group.title}
              className="skill-group"
              delay={reduceMotion ? 0 : index * 0.07}
            >
              <div className="skill-group-head">
                <span className="mono">{String(index + 1).padStart(2, '0')}</span>
                <h3>{group.title}</h3>
                <ArrowUpRight size={16} aria-hidden="true" />
              </div>
              <div className="skill-list">
                {group.items.map((skill) => (
                  <span className="skill-chip" key={skill}>{skill}</span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectArtwork({ project }) {
  if (project.visual === 'address-book') {
    return (
      <div className="project-artwork address-schema">
        <div className="artwork-label mono">DATA MODEL / CONTACTS</div>
        <svg viewBox="0 0 360 200" aria-hidden="true">
          <path d="M92 100h74m96 0h-74M204 73v-28m0 110v-28" />
          <path d="M45 100h23m272 0h-23M204 18v18m0 128v18" />
          <rect x="68" y="65" width="98" height="70" rx="3" />
          <rect x="242" y="65" width="70" height="70" rx="3" />
          <rect x="174" y="18" width="60" height="27" rx="3" />
          <rect x="174" y="155" width="60" height="27" rx="3" />
          <circle cx="92" cy="90" r="5" />
          <circle cx="92" cy="109" r="5" />
          <circle cx="204" cy="100" r="8" />
        </svg>
        <div className="schema-label schema-contact mono">CONTACT<br /><span>record</span></div>
        <div className="schema-label schema-index mono">INDEX<br /><span>lookup</span></div>
        <div className="schema-footer mono">CREATE <i /> READ <i /> UPDATE <i /> DELETE</div>
      </div>
    );
  }

  if (project.visual === 'snake') {
    const snake = new Set([20, 32, 33, 34, 46, 58]);
    return (
      <div className="project-artwork snake-schematic">
        <div className="artwork-label mono">GAME LOOP / 01</div>
        <div className="snake-board" aria-hidden="true">
          {Array.from({ length: 96 }, (_, cell) => (
            <span
              className={[
                'snake-cell',
                snake.has(cell) ? 'is-snake' : '',
                cell === 20 ? 'is-head' : '',
                cell === 77 ? 'is-food' : '',
              ].filter(Boolean).join(' ')}
              key={cell}
            />
          ))}
        </div>
        <div className="snake-axis mono"><span>INPUT</span><span>UPDATE</span><span>RENDER</span></div>
        <div className="snake-coordinates mono">X 08 <i /> Y 02</div>
      </div>
    );
  }

  if (project.visual === 'v2x') {
    return (
      <div className="project-artwork v2x-schematic">
        <div className="artwork-label mono">VEHICLE ↔ INFRASTRUCTURE</div>
        <svg className="v2x-network" viewBox="0 0 360 200" aria-hidden="true">
          <path className="road-line" d="M18 146h324M18 160h324" />
          <path className="signal-line" d="M83 115 176 50l99 65M83 115l90 15 102-15M176 50l-3 80" />
          <path className="signal-line signal-secondary" d="M83 115 176 50M276 115l-103 15" />
          <rect className="vehicle-node" x="48" y="120" width="48" height="19" rx="5" />
          <rect className="vehicle-node" x="148" y="120" width="48" height="19" rx="5" />
          <rect className="vehicle-node" x="252" y="120" width="48" height="19" rx="5" />
          <circle className="network-node" cx="83" cy="115" r="5" />
          <circle className="network-node" cx="173" cy="130" r="5" />
          <circle className="network-node" cx="276" cy="115" r="5" />
          <path className="tower" d="m160 56 13-27 13 27m-20-4h14m-18 8h22m-15-4v7m8-7v7" />
          <circle className="network-node" cx="176" cy="50" r="6" />
        </svg>
        <div className="v2x-label v2x-label-top mono">RSU / V2X</div>
        <div className="v2x-label v2x-label-bottom mono">RESOURCE ALLOCATION</div>
      </div>
    );
  }

  return (
    <div className="project-artwork dashboard-schematic">
      <div className="dashboard-topbar">
        <span className="mono">DEV / WORKSPACE</span>
        <span className="dashboard-lights"><i /><i /><i /></span>
      </div>
      <div className="dashboard-layout">
        <aside className="dashboard-rail" aria-hidden="true">
          <span className="rail-active" />
          <i /><i /><i /><i />
        </aside>
        <div className="dashboard-main">
          <div className="dashboard-heading">
            <span className="mono">OVERVIEW</span>
            <i />
          </div>
          <div className="dashboard-widgets">
            <div className="dashboard-widget widget-wide">
              <span className="mono">ACTIVITY</span>
              <div className="activity-chart"><i /><i /><i /><i /><i /><i /><i /><i /></div>
            </div>
            <div className="dashboard-widget">
              <span className="mono">TASKS</span>
              <div className="task-lines"><i /><i /><i /></div>
            </div>
            <div className="dashboard-widget">
              <span className="mono">STATUS</span>
              <div className="status-ring"><i /></div>
            </div>
          </div>
          <div className="dashboard-footer mono">COMPONENTS <i /> DATA <i /> STATE</div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, index }) {
  const reduceMotion = useReducedMotion();
  const hasLinks = project.demoUrl || project.repoUrl;

  function handlePointerMove(event) {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    event.currentTarget.style.setProperty('--card-x', `${-y * 4}deg`);
    event.currentTarget.style.setProperty('--card-y', `${x * 4}deg`);
  }

  function resetTilt(event) {
    event.currentTarget.style.setProperty('--card-x', '0deg');
    event.currentTarget.style.setProperty('--card-y', '0deg');
  }

  return (
    <Reveal
      as="article"
      className={`project-card project-${project.accent}`}
      delay={index * 0.07}
    >
      <motion.div
        className="project-card-inner"
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        whileHover={reduceMotion ? undefined : { y: -6 }}
        transition={{ duration: 0.3 }}
      >
        <div className={`project-art project-art-${project.visual}`} aria-hidden="true">
          <div className="project-art-grid" />
          <ProjectArtwork project={project} />
          <span className="project-art-index mono">{project.number} / 04</span>
        </div>
        <div className="project-information">
          <div className="project-meta mono">
            <span>PROJECT / {project.number}</span>
            <MoveUpRight size={15} aria-hidden="true" />
          </div>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <div className="project-tags">
            {project.technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
          <div className="project-links">
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noreferrer">
                View project <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noreferrer">
                <Github size={15} aria-hidden="true" /> Source
              </a>
            )}
            {!hasLinks && <span className="project-links-missing">Project links not provided</span>}
          </div>
        </div>
      </motion.div>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section className="content-section work-section" id="work" aria-labelledby="work-title">
      <div className="page-shell">
        <SectionHeading
          index="03"
          id="work-title"
          eyebrow="Selected projects"
          title={<>Ideas, made<br /><span>interactive.</span></>}
          note="A selection of engineering and frontend projects. Repositories and live demos will appear here when available."
        />
        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.number} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section className="content-section experience-section" id="experience" aria-labelledby="experience-title">
      <div className="page-shell">
        <SectionHeading
          index="04"
          id="experience-title"
          eyebrow="Experience & learning"
          title={<>Where I’ve been<br /><span>growing.</span></>}
          note="Professional experience, hands-on training and internships."
        />
        <div className="timeline">
          {experience.map((item, index) => (
            <Reveal as="article" className="timeline-item" key={item.organization} delay={index * 0.06}>
              <div className="timeline-marker"><span>{String(index + 1).padStart(2, '0')}</span></div>
              <div className="timeline-content">
                <p className="mono">{item.kind}</p>
                <h3>{item.organization}</h3>
                <p className="timeline-role">{item.role}</p>
              </div>
              <span className="timeline-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactLink({ href, icon: Icon, label, value }) {
  if (!href) {
    return (
      <div className="contact-link contact-link-unavailable" aria-label={`${label} link not provided`}>
        <Icon size={17} aria-hidden="true" />
        <span>{label}</span>
        <small>Not provided</small>
      </div>
    );
  }
  return (
    <a className="contact-link" href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}>
      <Icon size={17} aria-hidden="true" />
      <span>{label}</span>
      <small>{value}</small>
      <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  );
}

export function Contact() {
  const [message, setMessage] = useState('');
  const canEmail = Boolean(profile.email);

  function handleSubmit(event) {
    event.preventDefault();
    if (!profile.email) return;
    const formData = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio enquiry — ${formData.get('name')}`);
    const body = encodeURIComponent(
      `From: ${formData.get('name')} (${formData.get('email')})\n\n${formData.get('message')}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setMessage('Your email app should open with the message ready to send.');
  }

  return (
    <section className="content-section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="page-shell">
        <div className="contact-panel">
          <div className="contact-copy">
            <Reveal>
              <p className="section-eyebrow mono"><span>05</span> / Start a conversation</p>
              <h2 id="contact-title">Let’s build<br /><span>something meaningful.</span></h2>
              <p className="contact-intro">
                Have an opportunity, a project idea or a question? I’d be glad to hear from you.
              </p>
            </Reveal>
            <Reveal className="contact-details" delay={0.08}>
              <ContactLink href={profile.email ? `mailto:${profile.email}` : ''} icon={Mail} label="Email" value={profile.email} />
              <ContactLink href={profile.linkedinUrl} icon={Linkedin} label="LinkedIn" value="Profile" />
              <ContactLink href={profile.githubUrl} icon={Github} label="GitHub" value="Projects" />
              {profile.resumeUrl ? (
                <a className="resume-link" href={profile.resumeUrl} download>
                  <ArrowDownToLine size={16} aria-hidden="true" /> Download résumé
                </a>
              ) : (
                <span className="resume-link resume-unavailable" aria-disabled="true" title="A résumé file has not been provided">
                  <ArrowDownToLine size={16} aria-hidden="true" /> Résumé not provided
                </span>
              )}
            </Reveal>
          </div>

          <Reveal className="contact-form-wrap" delay={0.12}>
            <div className="form-heading">
              <span className="mono">SEND A NOTE</span>
              <span className="form-status"><i /> {canEmail ? 'EMAIL READY' : 'EMAIL NOT CONFIGURED'}</span>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <label>
                <span>Your name</span>
                <input name="name" autoComplete="name" placeholder="How should I address you?" required />
              </label>
              <label>
                <span>Your email</span>
                <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
              </label>
              <label>
                <span>What’s on your mind?</span>
                <textarea name="message" rows="4" placeholder="Tell me a little about it..." required />
              </label>
              <button className="button-primary form-submit" type="submit" disabled={!canEmail}>
                {canEmail ? 'Continue via email' : 'Email address needed'}
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
              {message && <p className="form-feedback" role="status">{message}</p>}
              {!canEmail && (
                <p className="form-hint">
                  The form is ready to use once an email address is added to the portfolio settings.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
