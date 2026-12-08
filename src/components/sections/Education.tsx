"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/language-context";
import { GraduationCap } from "lucide-react";

export function Education() {
    const { t } = useLanguage();

    return (
        <section
            id="education"
            className="container mx-auto px-6 py-24 border-b border-border scroll-mt-16"
        >
            <div className="max-w-4xl grid gap-8 md:grid-cols-[200px_1fr]">
                <div>
                    <h2 className="text-sm font-mono text-muted-foreground uppercase tracking-widest sticky top-24">
                        {t.education.title}
                    </h2>
                </div>

                <div className="space-y-8">
                    {t.education.items.map((item, index) => (
                        <motion.article
                            key={item.slug}
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="rounded-xl border border-border bg-card/40 p-6 sm:p-8 space-y-1.5 hover:border-foreground/20 transition-colors"
                        >
                            <div className="flex items-center gap-2">
                                <GraduationCap className="h-4 w-4 text-muted-foreground shrink-0" />
                                <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                                    {item.school} &middot; {item.location}
                                </span>
                            </div>
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
                                    {item.degree}
                                </h3>
                                <span className="inline-flex items-center rounded-full border border-border bg-muted/20 px-2.5 py-0.5 text-xs font-mono text-muted-foreground">
                                    {item.status}
                                </span>
                            </div>
                            <p className="text-xs font-mono text-muted-foreground">
                                {item.graduation}
                            </p>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
