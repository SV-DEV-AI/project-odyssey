"use client";

import { PROFILE_DATA, CONTACT_DATA } from "@/data/profile";
import { PROJECTS_DATA } from "@/data/projects";
import {
  ACHIEVEMENTS_DATA,
  CERTIFICATIONS_DATA,
  EDUCATION_DATA,
  EXPERIENCE_DATA,
  SKILL_CATEGORIES,
} from "@/data/experience";
import { ActionLink } from "@/components/common/ActionButton";

import type { WebGLCapabilities } from "@/lib/webgl";

interface FallbackOverviewProps {
  reason?: string;
  devDiagnostics?: WebGLCapabilities;
}

const IS_DEV = process.env.NODE_ENV === "development";

export function FallbackOverview({ reason, devDiagnostics }: FallbackOverviewProps) {
  return (
    <div className="mx-auto max-w-[var(--spacing-container)] space-y-16 px-4 py-12 sm:px-6 sm:py-16">
      {reason && (
        <div
          role="note"
          className="space-y-1 rounded-xl border border-border-gold bg-surface/80 px-4 py-3 text-xs text-ink-secondary"
        >
          <p>
            <span className="font-semibold text-gold-400">2D Fallback Active:</span> {reason}
          </p>
          {IS_DEV && devDiagnostics && (
            <p className="font-mono text-[11px] text-ink-muted">
              [DEV Diagnostics] webgl2Global={String(devDiagnostics.webgl2Global)} •
              contextResult={devDiagnostics.contextResult} • rendererInit=skipped
            </p>
          )}
        </div>
      )}

      {/* Identity Hero */}
      <section aria-labelledby="overview-identity-heading" className="space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface/80 px-3.5 py-1 text-xs text-ink-secondary">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-400" />
          <span>{PROFILE_DATA.roleHeadline}</span>
        </div>

        <h1
          id="overview-identity-heading"
          className="font-display text-4xl font-semibold tracking-tight text-ink-primary sm:text-6xl"
        >
          {PROFILE_DATA.name}
        </h1>

        <p className="max-w-2xl text-lg font-medium text-gold-400">{PROFILE_DATA.tagline}</p>
        <p className="max-w-3xl text-base leading-relaxed text-ink-secondary">
          {PROFILE_DATA.bio}
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          {CONTACT_DATA.socialLinks.map((link) => (
            <ActionLink
              key={link.id}
              href={link.url}
              external
              variant={link.id === "github" ? "primary" : "secondary"}
              size="md"
            >
              {link.label} ({link.handle})
            </ActionLink>
          ))}
        </div>
      </section>

      {/* Flagship Projects */}
      <section aria-labelledby="overview-projects-heading" className="space-y-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold-400">
            Production District
          </p>
          <h2
            id="overview-projects-heading"
            className="mt-1 font-display text-3xl font-semibold text-ink-primary"
          >
            Selected Projects
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {PROJECTS_DATA.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface/80 p-6 shadow-[var(--shadow-card)]"
            >
              <div className="space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-wider text-gold-400">
                  {project.category}
                </p>
                <h3 className="font-display text-2xl font-semibold text-ink-primary">
                  {project.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-secondary">{project.summary}</p>
                {project.scaleNote && (
                  <p className="font-mono text-xs text-emerald-400">Scale: {project.scaleNote}</p>
                )}
                <ul className="flex flex-wrap gap-1.5 pt-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-border-subtle bg-obsidian px-2.5 py-0.5 text-[11px] text-ink-secondary"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-border-subtle pt-4">
                <ActionLink href={project.liveUrl} external variant="primary" size="sm">
                  Visit Live
                </ActionLink>
                {project.repoUrl && (
                  <ActionLink href={project.repoUrl} external variant="secondary" size="sm">
                    Source
                  </ActionLink>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section aria-labelledby="overview-experience-heading" className="space-y-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold-400">
            Professional Background
          </p>
          <h2
            id="overview-experience-heading"
            className="mt-1 font-display text-3xl font-semibold text-ink-primary"
          >
            Experience
          </h2>
        </div>

        <div className="grid gap-5">
          {EXPERIENCE_DATA.map((exp) => (
            <article
              key={exp.id}
              className="rounded-2xl border border-border-subtle bg-surface/75 p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-lg font-semibold text-ink-primary">
                    {exp.role} — <span className="text-gold-400">{exp.company}</span>
                  </h3>
                  <p className="text-xs text-ink-muted">
                    {exp.category} • {exp.location}
                  </p>
                </div>
                {exp.period && (
                  <span className="rounded-full border border-border-subtle bg-obsidian px-3 py-1 font-mono text-xs text-ink-secondary">
                    {exp.period}
                  </span>
                )}
              </div>
              <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-ink-secondary">
                {exp.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Skills & Education */}
      <section aria-labelledby="overview-skills-heading" className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold-400">
            Technical Arsenal
          </p>
          <h2
            id="overview-skills-heading"
            className="font-display text-3xl font-semibold text-ink-primary"
          >
            Skills
          </h2>
          <div className="space-y-4">
            {SKILL_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="rounded-xl border border-border-subtle bg-surface/70 p-4"
              >
                <h3 className="text-sm font-semibold text-ink-primary">{cat.title}</h3>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {cat.skills.map((s) => (
                    <span
                      key={s.name}
                      className="rounded-md border border-border-subtle bg-obsidian px-2.5 py-1 text-xs text-ink-secondary"
                    >
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold-400">
            Academic & Credentials
          </p>
          <h2 className="font-display text-3xl font-semibold text-ink-primary">
            Education & Verified Credentials
          </h2>
          <div className="space-y-4">
            {EDUCATION_DATA.map((edu) => (
              <div
                key={edu.id}
                className="rounded-xl border border-border-subtle bg-surface/70 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-ink-primary">{edu.institution}</h3>
                  <span className="font-mono text-xs text-gold-400">{edu.period}</span>
                </div>
                <p className="mt-1 text-xs text-ink-secondary">{edu.credential}</p>
              </div>
            ))}

            <div className="rounded-xl border border-border-subtle bg-surface/70 p-4">
              <h3 className="text-sm font-semibold text-ink-primary">
                Verified Certifications ({CERTIFICATIONS_DATA.length})
              </h3>
              <ul className="mt-2 space-y-2 text-xs text-ink-secondary">
                {CERTIFICATIONS_DATA.map((cert) => (
                  <li key={cert.id} className="flex items-center justify-between gap-2">
                    <span>{cert.title}</span>
                    <span className="font-mono text-gold-400">
                      {cert.issuer} • {cert.year}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-border-subtle bg-surface/70 p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-ink-primary">
                  Algorithm Practice (LeetCode)
                </h3>
                <span className="font-mono text-xs text-emerald-400">
                  {ACHIEVEMENTS_DATA.leetcodeSolvedLabel} Solved
                </span>
              </div>
              <p className="mt-1 text-xs text-ink-secondary">
                Focus: {ACHIEVEMENTS_DATA.leetcodeTopics.join(" • ")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border-subtle pt-8 text-xs text-ink-muted">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p>{CONTACT_DATA.availabilityNote}</p>
          <p>{CONTACT_DATA.timezone}</p>
        </div>
      </footer>
    </div>
  );
}
