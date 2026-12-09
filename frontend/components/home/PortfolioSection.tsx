"use client";

import { useLocale } from "@/components/providers/LocaleProvider";
import { byId, fill } from "@/lib/i18n";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { caseStudyPages } from "@/data/caseStudyPages";
import { homePortfolioSlugs } from "@/data/portfolio";
import type { PortfolioCaseStudy } from "@/types/portfolioPage";

/** Technologies shown on a card; the rest are counted ("+3"). */
const MAX_TAGS = 4;

interface PortfolioSectionProps {
  /** Published cases from the portfolio API (already localized). */
  items: PortfolioCaseStudy[];
}

export default function PortfolioSection({ items }: PortfolioSectionProps) {
  const { t } = useLocale();
  const projects = homePortfolioSlugs
    .map((slug) => items.find((item) => item.slug === slug))
    .filter((item): item is PortfolioCaseStudy => Boolean(item));

  return (
    <section className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow={t.home.portfolio.eyebrow}
            title={t.home.portfolio.title}
            description={t.home.portfolio.description}
          />

          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--text-primary)]/15 bg-[var(--text-primary)]/5 px-5 py-2.5 text-sm font-semibold text-slate-200 light:text-slate-800 transition hover:bg-[var(--text-primary)]/10"
          >
            {t.home.portfolio.allProjects}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {projects.length > 0 ? (
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => {
              // A case with a hand-written page opens it; the others use the
              // generic case page.
              const href = byId(caseStudyPages, project.slug) ?? `/portfolio/${project.slug}`;
              const extraTags = project.technologies.length - MAX_TAGS;
              return (
                <motion.div
                  key={project.slug}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Link
                    href={href}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--text-primary)]/10 bg-[var(--text-primary)]/[0.03] backdrop-blur-xl transition hover:-translate-y-1 hover:border-violet-400/30 hover:shadow-[0_0_30px_rgba(124,58,237,0.2)]"
                  >
                    <div className="relative h-44 overflow-hidden">
                      {project.screenshotUrl ? (
                        <>
                          <Image
                            src={project.screenshotUrl}
                            alt={fill(t.portfolio.card.screenshotAlt, { title: project.title })}
                            fill
                            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                            className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"
                          />
                        </>
                      ) : (
                        <div className={`h-full w-full bg-gradient-to-br ${project.gradientFrom} ${project.gradientTo}`} />
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <span className="inline-flex w-fit rounded-full border border-[var(--text-primary)]/10 bg-[var(--text-primary)]/5 px-3 py-1 text-xs font-medium text-slate-300 light:text-slate-700">
                        {t.portfolio.categories[project.category] ?? project.category}
                      </span>

                      <p className="mt-4 font-semibold leading-snug text-slate-100 light:text-slate-900">
                        {project.title}
                      </p>
                      <p className="mt-2 flex-1 text-sm leading-6 text-slate-400 light:text-slate-600">
                        {project.summary}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--text-primary)]/10 pt-4">
                        {project.technologies.slice(0, MAX_TAGS).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-[var(--text-primary)]/5 px-2.5 py-1 text-xs text-slate-400 light:text-slate-600"
                          >
                            {tag}
                          </span>
                        ))}
                        {extraTags > 0 ? (
                          <span className="rounded-full bg-[var(--text-primary)]/5 px-2.5 py-1 text-xs text-slate-400 light:text-slate-600">
                            +{extraTags}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        ) : null}
      </div>
    </section>
  );
}
