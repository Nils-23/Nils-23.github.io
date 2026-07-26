"use client";

import { profile } from "@/data/portfolio";
import { useLanguage } from "@/context/language-context";

export function Footer() {
    const { t } = useLanguage();

    return (
        <footer className="border-t border-border/60 bg-background/30 py-8 transition-colors duration-300">
            <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-muted-foreground">
                <p>
                    © {new Date().getFullYear()} {profile.name}. {t.footer.rights}
                </p>
                <p>
                    {t.footer.builtWith}
                </p>
            </div>
        </footer>
    );
}
