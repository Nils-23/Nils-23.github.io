"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/language-context";
import { Briefcase } from "lucide-react";

export function Experience() {
    const { t } = useLanguage();

    return (
        <section
            id="experience"
            className="container mx-auto px-6 py-24 border-b border-border scroll-mt-16"
        >
            <div className="max-w-4xl grid gap-8 md:grid-cols-[200px_1fr]">
                <div>
                    <h2 className="text-sm font-mono text-muted-foreground uppercase tracking-widest sticky top-24">
                        {t.experience.title}
                    </h2>
                </div>

                <div className="space-y-8">
                    <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
                        {t.experience.description}
                    </p>

                    {t.experience.items.map((item, index) => (
                        <motion.article
                            key={item.slug}
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="rounded-xl border border-border bg-card/40 p-6 sm:p-8 space-y-6 hover:border-foreground/20 transition-colors"
                        >
                            {/* Header: role, organization, dates */}
                            <div className="space-y-1.5 min-w-0">
                                <div className="flex items-center gap-2">
                                    <Briefcase className="h-4 w-4 text-muted-foreground shrink-0" />
                                    <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                                        {item.org}
                                        {"location" in item && item.location && <> &middot; {item.location}</>}
                                    </span>
                                </div>
                                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                                    <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
                                        {item.role}
                                    </h3>
                                    {"employment" in item && item.employment && (
                                        <span className="inline-flex items-center rounded-full border border-border bg-muted/20 px-2.5 py-0.5 text-xs font-mono text-muted-foreground">
                                            {item.employment}
                                        </span>
                                    )}
                                </div>
                                <p className="text-xs font-mono text-muted-foreground">
                                    {item.dates}
                                    {"orgFull" in item && item.orgFull && <> &middot; {item.orgFull}</>}
                                </p>
                            </div>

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

                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
