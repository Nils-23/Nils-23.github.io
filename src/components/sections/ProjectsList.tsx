"use client";

import { useLanguage } from "@/context/language-context";
import { ProjectCard } from "@/components/ui/ProjectCard";

export function ProjectsList() {
    const { t } = useLanguage();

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
                {t.projects.map((project, index) => (
                    <ProjectCard key={project.slug} project={project} index={index} />
                ))}
            </div>
        </section>
    );
}
