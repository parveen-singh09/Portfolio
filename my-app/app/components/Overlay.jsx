'use client';
import {
  ArrowUpRight,
  Code2,
  Download,
  GraduationCap,
  Mail,
  Play,
  Trophy,
} from 'lucide-react';
import { profile, projects } from '../data/profile';
import { GithubFilledIcon, TechBadge } from './TechBadge';

const METRIC_META = {
  dsa: {
    Icon: Code2,
    iconColor: 'text-emerald-400',
    accentBorder: 'border-t-emerald-500/60',
  },
  rank: {
    Icon: Trophy,
    iconColor: 'text-amber-400',
    accentBorder: 'border-t-amber-500/60',
  },
  youtube: {
    Icon: Play,
    iconColor: 'text-rose-400',
    accentBorder: 'border-t-rose-500/60',
  },
  degree: {
    Icon: GraduationCap,
    iconColor: 'text-sky-400',
    accentBorder: 'border-t-sky-500/60',
  },
};

function Nav() {
  return (
    <header className="fixed top-0 left-0 z-50 h-18 w-full bg-gradient-to-b from-black via-black/80 to-transparent">
      <nav className="mx-auto flex h-full items-center justify-between px-6 lg:px-[4%]">
        <a
          href="#top"
          className="text-base font-semibold tracking-tight text-white"
        >
          {profile.name}
        </a>

        <div className="flex items-center gap-6 text-sm font-medium text-neutral-300">
          <a href="#top" className="hidden transition hover:text-white sm:inline">
            Overview
          </a>
          <a
            href="#capabilities"
            className="hidden transition hover:text-white sm:inline"
          >
            Stack
          </a>
          <a href="#projects" className="transition hover:text-white">
            Projects
          </a>
          <a
            href={profile.resume}
            download
            className="inline-flex items-center gap-2 rounded-md bg-white px-3.5 py-1.5 text-sm font-semibold text-black transition hover:bg-neutral-200"
          >
            <Download className="h-4 w-4" strokeWidth={2.2} />
            <span>Resume</span>
          </a>
        </div>
      </nav>
    </header>
  );
}

function MetricCard({ metric }) {
  const { Icon, iconColor, accentBorder } =
    METRIC_META[metric.id] || METRIC_META.dsa;

  return (
    <div
      className={`flex h-full flex-col justify-between gap-4 rounded-xl border border-neutral-800 border-t-2 ${accentBorder} bg-[#0b0b0e] p-5 transition hover:border-neutral-700`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-semibold tracking-wider text-neutral-400">
          {metric.tag}
        </span>
        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-950">
          <Icon className={`h-4 w-4 ${iconColor}`} strokeWidth={2} />
        </span>
      </div>

      <div>
        <div className="text-3xl font-bold tracking-tight tabular-nums text-white xl:text-4xl">
          {metric.value}
        </div>
        <div className="mt-1.5 text-sm font-semibold text-white">
          {metric.label}
        </div>
        <div className="mt-0.5 text-sm leading-snug text-neutral-400">
          {metric.detail}
        </div>
      </div>
    </div>
  );
}

function ProjectOverview({ project }) {
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3 text-sm font-semibold tracking-widest text-rose-400">
        <span>PROJECT {project.index}</span>
        <span className="h-px w-8 bg-rose-500/60" />
      </div>

      <h2 className="text-4xl font-bold tracking-tight text-white xl:text-5xl">
        {project.title}
      </h2>

      <p className="max-w-md text-base leading-relaxed text-neutral-300">
        {project.subtitle}
      </p>

      <div className="flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <TechBadge key={tech} name={tech} />
        ))}
      </div>

      <div className="pt-1">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-neutral-200"
        >
          <span>{project.linkLabel}</span>
          <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
        </a>
      </div>
    </div>
  );
}

function ProjectSpecs({ project }) {
  return (
    <div className="divide-y divide-neutral-800/80 rounded-xl border border-neutral-800 bg-[#0b0b0e]">
      {project.specs.map((spec) => (
        <div key={spec.label} className="p-5">
          <div className="text-sm font-semibold text-rose-400">
            {spec.label}
          </div>
          <p className="mt-1 text-base leading-relaxed text-neutral-200">
            {spec.detail}
          </p>
        </div>
      ))}
    </div>
  );
}

export function Overlay() {
  const [gateway, dialogBuddy] = projects;

  return (
    <div className="relative z-10">
      <Nav />

      {/* Mobile top spacer keeps the animated portrait unobstructed on load */}
      <div className="h-[68vw] sm:h-[46vw] lg:hidden" aria-hidden="true" />

      <div className="bg-black lg:bg-transparent">
        {/* Band 1: Identity & Key Metrics */}
        <section
          id="top"
          className="px-6 py-12 lg:flex lg:min-h-screen lg:items-center lg:px-[4%] lg:pt-24 lg:pb-16"
        >
          <div className="grid w-full grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_38vw_minmax(0,1fr)] lg:items-center">
            <div className="space-y-6">
              <div className="flex items-center gap-2.5 text-sm font-medium tracking-wide text-neutral-400">
                <span className="h-2 w-2 rounded-full bg-rose-500" />
                <span>
                  {profile.role} · {profile.location}
                </span>
              </div>

              <h1 className="text-5xl font-bold leading-[0.95] tracking-[-0.03em] text-white sm:text-6xl xl:text-7xl">
                {profile.firstName}
                <br />
                {profile.lastName}
              </h1>

              <p className="max-w-md text-base leading-relaxed text-neutral-300">
                {profile.summary}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={profile.resume}
                  download
                  className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-neutral-200"
                >
                  <Download className="h-4 w-4" strokeWidth={2.2} />
                  <span>Resume</span>
                </a>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-neutral-800 bg-[#0b0b0e] px-4 py-2.5 text-sm font-medium text-white transition hover:border-neutral-600"
                >
                  <GithubFilledIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            <div className="hidden lg:block" aria-hidden="true" />

            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                {profile.metrics.map((metric) => (
                  <MetricCard key={metric.id} metric={metric} />
                ))}
              </div>

              <a
                href={`mailto:${profile.email}`}
                className="flex items-center justify-between gap-3 rounded-xl border border-neutral-800 bg-[#0b0b0e] px-5 py-4 text-sm transition hover:border-neutral-700"
              >
                <span className="flex items-center gap-2.5 font-medium text-white">
                  <Mail className="h-4 w-4 text-rose-400" strokeWidth={2} />
                  <span>{profile.email}</span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-neutral-400"
                  strokeWidth={2}
                />
              </a>
            </div>
          </div>
        </section>

        {/* Band 2: Engineering Focus & Technical Matrix */}
        <section
          id="capabilities"
          className="border-t border-neutral-900 px-6 py-16 lg:flex lg:min-h-screen lg:items-center lg:border-t-0 lg:px-[4%] lg:py-24"
        >
          <div className="grid w-full grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_38vw_minmax(0,1fr)] lg:items-center">
            <div className="space-y-6">
              <div className="flex items-center gap-3 text-sm font-semibold tracking-widest text-rose-400">
                <span>02 / CAPABILITIES</span>
                <span className="h-px w-8 bg-rose-500/60" />
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Systems &amp; Stack
              </h2>

              <div className="space-y-5">
                {profile.focusAreas.map((item) => (
                  <div
                    key={item.area}
                    className="border-l-2 border-rose-500/80 pl-4"
                  >
                    <h3 className="text-base font-semibold text-white">
                      {item.area}
                    </h3>
                    <p className="mt-1 text-base leading-relaxed text-neutral-300">
                      {item.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden lg:block" aria-hidden="true" />

            <div className="divide-y divide-neutral-800/80 rounded-xl border border-neutral-800 bg-[#0b0b0e]">
              {profile.skillGroups.map((group) => (
                <div key={group.category} className="p-4 sm:px-5 sm:py-4">
                  <div className="text-sm font-medium text-neutral-400">
                    {group.category}
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <TechBadge key={skill} name={skill} dark />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Band 3: Project 01 - Smart API Gateway */}
        <section
          id="projects"
          className="border-t border-neutral-900 px-6 py-16 lg:flex lg:min-h-screen lg:items-center lg:border-t-0 lg:px-[4%] lg:py-24"
        >
          <div className="grid w-full grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_38vw_minmax(0,1fr)] lg:items-center">
            <ProjectOverview project={gateway} />
            <div className="hidden lg:block" aria-hidden="true" />
            <ProjectSpecs project={gateway} />
          </div>
        </section>

        {/* Band 4: Project 02 - DialogBuddy (Alternating Layout) & Footer */}
        <section className="border-t border-neutral-900 px-6 pt-16 pb-12 lg:flex lg:min-h-screen lg:flex-col lg:justify-between lg:border-t-0 lg:px-[4%] lg:pt-24 lg:pb-10">
          <div className="my-auto grid w-full grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_38vw_minmax(0,1fr)] lg:items-center">
            <div className="order-2 lg:order-1">
              <ProjectSpecs project={dialogBuddy} />
            </div>

            <div className="hidden lg:order-2 lg:block" aria-hidden="true" />

            <div className="order-1 lg:order-3">
              <ProjectOverview project={dialogBuddy} />
            </div>
          </div>

          <footer className="mt-16 grid w-full grid-cols-1 gap-5 border-t border-neutral-900 pt-6 text-sm text-neutral-400 lg:grid-cols-[minmax(0,1fr)_38vw_minmax(0,1fr)] lg:items-center lg:border-t-0">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="text-neutral-300">
                © 2026 {profile.name}
              </span>
              <span className="text-neutral-700">·</span>
              <a
                href={`mailto:${profile.email}`}
                className="transition hover:text-white"
              >
                {profile.email}
              </a>
            </div>

            <div className="hidden lg:block" aria-hidden="true" />

            <div className="flex items-center gap-5 whitespace-nowrap lg:justify-end">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-white"
              >
                <GithubFilledIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-white"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
              </a>
              <a
                href={profile.resume}
                download
                className="inline-flex items-center gap-1.5 transition hover:text-white"
              >
                <Download className="h-3.5 w-3.5" strokeWidth={2} />
                <span>Resume</span>
              </a>
            </div>
          </footer>
        </section>
      </div>
    </div>
  );
}
