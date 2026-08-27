"use client";

import { motion } from "framer-motion";
import { certifications } from "@/data/portfolio";
import { useLanguage } from "@/context/language-context";
import { BadgeCheck, FileText } from "lucide-react";

export function Certifications() {
    const { t } = useLanguage();

    return (
        <section
            id="certifications"
            className="container mx-auto px-6 py-24 border-b border-border scroll-mt-16"
        >
            <div className="max-w-4xl grid gap-8 md:grid-cols-[200px_1fr]">
                <div>
                    <h2 className="text-sm font-mono text-muted-foreground uppercase tracking-widest sticky top-24">
                        {t.certifications.title}
                    </h2>
                </div>

                <div className="space-y-8">
                    <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
                        {t.certifications.description}
                    </p>

                    {t.certifications.items.map((item, index) => {
                        const meta = certifications.find((c) => c.slug === item.slug);
                        const stats = meta && "stats" in meta ? meta.stats : undefined;
                        const credentialUrl =
                            meta && "credentialUrl" in meta ? meta.credentialUrl : undefined;

                        return (
                            <motion.article
                                key={item.slug}
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="rounded-xl border border-border bg-card/40 p-6 sm:p-8 space-y-6 hover:border-foreground/20 transition-colors"
                            >
                                {/* Header: credential identity */}
                                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                                    <div className="space-y-1.5 min-w-0">
                                        <div className="flex items-center gap-2">
                                            <BadgeCheck className="h-4 w-4 text-emerald-500 shrink-0" />
                                            <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                                                {item.issuer} &middot; {item.type}
                                            </span>
                                        </div>
                                        <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
                                            {item.name}
                                        </h3>
                                        <p className="text-xs font-mono text-muted-foreground">
                                            {item.date}
                                            {stats && (
                                                <>
                                                    {" · "}
                                                    {stats.courses} {t.certifications.coursesLabel}
                                                    {" · "}
                                                    {stats.projects} {t.certifications.projectsLabel}
                                                    {" · "}
                                                    {stats.hours} {t.certifications.hoursLabel}
                                                </>
                                            )}
                                        </p>
                                    </div>

                                    {(credentialUrl || meta?.certificateUrl) && (
                                        <a
                                            href={credentialUrl ?? meta?.certificateUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground hover:border-foreground/20 transition-all focus-visible:ring-1 focus-visible:ring-ring"
                                        >
                                            <FileText className="h-4 w-4" />
                                            <span>{t.certifications.certificateLabel}</span>
                                        </a>
                                    )}
                                </div>

                                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                                    {item.summary}
                                </p>

                                {/* Recruiter-scannable outcomes */}
                                {item.highlights.length > 0 && (
                                <ul className="space-y-2.5">
                                    {item.highlights.map((highlight) => (
                                        <li
                                            key={highlight}
                                            className="flex gap-3 text-sm text-muted-foreground leading-relaxed"
                                        >
                                            <span className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-foreground/40" />
                                            <span>{highlight}</span>
                                        </li>
                                    ))}
                                </ul>
                                )}

                                {meta && (
                                    <div className="space-y-3 pt-2">
                                        <h4 className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                                            {t.certifications.coveredLabel}
                                        </h4>
                                        <div className="flex flex-wrap gap-2">
                                            {meta.skills.map((skill) => (
                                                <span
                                                    key={skill}
                                                    className="inline-block rounded border border-border bg-card/50 px-2.5 py-1 text-xs font-mono text-foreground hover:border-foreground/20 transition-colors"
                                                >
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </motion.article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
