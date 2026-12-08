"use client";

import { ArrowUpRight, Github } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { profile } from "@/data/portfolio";

export function ProjectsList() {
    const { t } = useLanguage();
    const featured = t.projects.filter((project) => project.featured);
    const more = t.projects.filter((project) => !project.featured);

    return (
        <section id="work" className="container mx-auto px-6 py-24 border-b border-border scroll-mt-16">
            <div className="max-w-4xl grid gap-8 md:grid-cols-[200px_1fr] mb-16">
                <div>
                    <h2 className="text-sm font-mono text-muted-foreground uppercase tracking-widest sticky top-24">
                        {t.work.title}
                    </h2>
                </div>
                <div>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                        {t.work.description}
                    </p>
                </div>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2 max-w-5xl mx-auto md:ml-[200px]">
                {featured.map((project, index) => (
                    <ProjectCard key={project.slug} project={project} index={index} />
                ))}
            </div>

            {/* More projects: compact list, full set on GitHub */}
            <div className="max-w-5xl mx-auto md:ml-[200px] mt-16 space-y-6">
                <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                    {t.work.moreTitle}
                </h3>
                <ul className="divide-y divide-border border-y border-border">
                    {more.map((project) => (
                        <li key={project.slug} className="flex flex-col gap-2 py-5 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                            <div className="space-y-1.5 min-w-0">
                                <p className="font-semibold tracking-tight text-foreground">{project.title}</p>
                                <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
                            </div>
                            {project.sourceUrl && (
                                <a
                                    href={project.sourceUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex shrink-0 items-center text-xs font-mono font-medium text-muted-foreground hover:text-foreground transition-colors sm:pt-1"
                                >
                                    <Github className="mr-1 h-3.5 w-3.5" />
                                    {t.work.card.sourceCode}
                                </a>
                            )}
                        </li>
                    ))}
                </ul>
                <a
                    href={`${profile.social.github}?tab=repositories`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm font-mono font-medium text-foreground hover:text-foreground/80 transition-colors"
                >
                    {t.work.moreGithub}
                    <ArrowUpRight className="ml-1 h-4 w-4" />
                </a>
            </div>
        </section>
    );
}
