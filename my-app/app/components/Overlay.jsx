'use client';
import { useState } from 'react';
import { profile, projects } from '../data/profile';

const navLinks = [
  ['Home', '#top'],
  ['About', '#about'],
  ['Projects', '#projects'],
  ['Contact', '#contact'],
];

const pill = 'rounded-full border border-white/15 bg-white/5 backdrop-blur-md';
const card = 'rounded-2xl border border-white/10 bg-white/[0.06] backdrop-blur-xl';

function Tag({ label }) {
  return (
    <div
      className={`inline-flex w-max items-center gap-2 px-4 py-1.5 text-xs uppercase tracking-widest text-white/70 ${pill}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
      {label}
    </div>
  );
}

function Nav() {
  return (
    <nav className="fixed top-0 left-0 z-50 flex w-full items-center justify-between px-5 py-5 lg:px-[6%]">
      <a href="#top" className="text-2xl font-semibold tracking-tight text-orange-500">
        Parveen
      </a>
      <ul className={`hidden items-center gap-1 px-2 py-2 text-sm md:flex ${pill}`}>
        {navLinks.map(([label, href]) => (
          <li key={href}>
            <a
              href={href}
              className="rounded-full px-4 py-2 text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
      <a
        href="#contact"
        className="rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-ink transition hover:bg-accent-soft"
      >
        Let&apos;s talk
      </a>
    </nav>
  );
}

function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center px-5 pt-28 pb-16 lg:px-[6%]"
    >
      <Tag label={`${profile.role} — available for work`} />

      <h1 className="mt-8 max-w-4xl text-6xl font-bold uppercase leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
        I build
        <br />
        scalable
        <br />
        <span className="font-Ovo italic text-accent lowercase">systems</span>
      </h1>

      <p className="mt-8 max-w-lg text-white/70">
        Full Stack Developer specializing in {profile.tagline}. I design
        distributed backends and the interfaces on top of them — from
        event-driven microservices to clean REST APIs.
      </p>

      <div className="mt-10 flex flex-wrap gap-4">
        <a
          href="#contact"
          className="flex items-center gap-2 rounded-full bg-accent px-8 py-3.5 font-medium text-ink transition hover:bg-accent-soft"
        >
          Contact me <span aria-hidden>↗</span>
        </a>
        <a
          href={profile.resume}
          download
          className={`flex items-center gap-2 px-8 py-3.5 font-medium text-white transition hover:bg-white/10 ${pill}`}
        >
          My resume <span aria-hidden>↓</span>
        </a>
      </div>

      <div
        className={`mt-12 w-max max-w-full p-5 lg:absolute lg:right-[6%] lg:top-1/2 lg:mt-0 lg:-translate-y-1/2 ${card}`}
      >
        <div className="text-xs uppercase tracking-widest text-white/50">
          Get in touch
        </div>
        <a
          href={`mailto:${profile.email}`}
          className="mt-2 block text-lg font-medium transition hover:text-accent"
        >
          {profile.email}
        </a>
        <div className="mt-1 text-sm text-white/60">{profile.location}</div>
        <div className="mt-4 flex gap-2 text-sm">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`px-3 py-1.5 transition hover:bg-white/10 ${pill}`}
          >
            GitHub
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={`px-3 py-1.5 transition hover:bg-white/10 ${pill}`}
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen flex-col justify-center px-5 py-24 lg:px-[6%]"
    >
      <Tag label="About me" />

      <h2 className="mt-6 max-w-4xl text-4xl font-bold uppercase leading-tight tracking-tight sm:text-5xl lg:text-6xl">
        I build systems that{' '}
        <span className="text-accent">scale and stay reliable</span>
      </h2>

      <div className="mt-10 max-w-6xl">
        <p className="max-w-3xl text-lg leading-relaxed text-white/70">
          {profile.summary}
        </p>

        <div className="mt-8 grid max-w-4xl gap-4 sm:grid-cols-3">
          {profile.achievements.map((a) => (
            <div key={a.label} className={`p-5 ${card}`}>
              <div className="text-3xl font-bold text-accent">{a.stat}</div>
              <div className="mt-1 text-sm text-white/60">{a.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 grid max-w-6xl gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(profile.skills).map(([group, items]) => (
          <div key={group}>
            <div className="mb-3 text-sm font-medium text-white/50">
              {group}
            </div>
            <div className="flex flex-wrap gap-2">
              {items.map((s) => (
                <span key={s} className={`px-3 py-1.5 text-sm text-white/80 ${pill}`}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section
      id="projects"
      className="relative flex min-h-screen flex-col justify-center px-5 py-24 lg:px-[6%]"
    >
      <Tag label="My work" />

      <h2 className="mt-6 max-w-4xl text-4xl font-bold uppercase leading-tight tracking-tight sm:text-5xl lg:text-6xl">
        Projects I&apos;ve <span className="text-accent">shipped</span>
      </h2>

      <div className="mt-12 grid max-w-6xl gap-6 lg:grid-cols-2">
        {projects.map((p) => (
          <div key={p.title} className={`flex flex-col p-7 ${card}`}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-2xl font-bold">{p.title}</h3>
                <p className="mt-1 text-white/60">{p.tagline}</p>
              </div>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 whitespace-nowrap rounded-full border border-accent/40 px-4 py-1.5 text-sm text-accent transition hover:bg-accent hover:text-ink"
              >
                {p.linkLabel} ↗
              </a>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-md bg-white/10 px-2.5 py-1 text-xs text-white/70"
                >
                  {s}
                </span>
              ))}
            </div>

            <ul className="mt-5 space-y-2.5">
              {p.points.map((pt, i) => (
                <li key={i} className="flex gap-2.5 text-sm text-white/70">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  {pt}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [result, setResult] = useState('');

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    formData.append('access_key', profile.web3formsKey);
    setResult('Sending…');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      setResult(data.success ? 'Message sent — thanks!' : 'Something went wrong.');
      if (data.success) event.target.reset();
    } catch {
      setResult('Network error — try again.');
    }
  };

  return (
    <section
      id="contact"
      className="relative flex min-h-screen flex-col justify-center px-5 py-24 lg:px-[6%]"
    >
      <Tag label="Contact" />

      <h2 className="mt-6 max-w-3xl text-4xl font-bold uppercase leading-tight tracking-tight sm:text-5xl lg:text-6xl">
        Let&apos;s build something <span className="text-accent">together</span>
      </h2>

      <form onSubmit={onSubmit} className={`mt-10 max-w-2xl p-6 ${card}`}>
        <div className="grid gap-4 sm:grid-cols-2">
          <input
            name="name"
            type="text"
            required
            placeholder="Your name"
            className="rounded-lg border border-white/10 bg-white/5 p-3 outline-none placeholder:text-white/40 focus:border-accent"
          />
          <input
            name="email"
            type="email"
            required
            placeholder="Your email"
            className="rounded-lg border border-white/10 bg-white/5 p-3 outline-none placeholder:text-white/40 focus:border-accent"
          />
        </div>
        <textarea
          name="message"
          rows="5"
          required
          placeholder="Your message"
          className="mt-4 w-full rounded-lg border border-white/10 bg-white/5 p-3 outline-none placeholder:text-white/40 focus:border-accent"
        />
        <button
          type="submit"
          className="mt-4 flex items-center gap-2 rounded-full bg-accent px-8 py-3 font-medium text-ink transition hover:bg-accent-soft"
        >
          Send message <span aria-hidden>↗</span>
        </button>
        {result && <p className="mt-4 text-sm text-white/70">{result}</p>}
      </form>

      <footer className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/60 sm:flex-row sm:items-center">
        <p>© 2026 {profile.name}. All rights reserved.</p>
        <div className="flex gap-6">
          <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="hover:text-white">
            GitHub
          </a>
          <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">
            LinkedIn
          </a>
        </div>
      </footer>
    </section>
  );
}

export function Overlay() {
  return (
    <div className="relative z-10">
      <Nav />
      <Hero />
      <About />
      <Projects />
      <Contact />
    </div>
  );
}
