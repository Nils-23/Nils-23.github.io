"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Languages } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { cn } from "@/lib/utils";

export function LanguageToggle({ className }: { className?: string }) {
  const { lang, toggleLang } = useLanguage();

  return (
    <button
      onClick={toggleLang}
      type="button"
      aria-label="Switch language"
      title={lang === "en" ? "Traduire en Français" : "Translate to English"}
      className={cn(
        "relative inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-mono font-medium shadow-xs hover:border-foreground/30 hover:bg-accent/50 transition-all focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring cursor-pointer select-none",
        className
      )}
    >
      <Languages className="h-3.5 w-3.5 text-muted-foreground" />
      
      <div className="relative flex items-center gap-1">
        <span
          className={cn(
            "transition-colors duration-200",
            lang === "en" ? "font-bold text-foreground" : "text-muted-foreground/60"
          )}
        >
          EN
        </span>
        <span className="text-muted-foreground/30 font-light">/</span>
        <span
          className={cn(
            "transition-colors duration-200",
            lang === "fr" ? "font-bold text-foreground" : "text-muted-foreground/60"
          )}
        >
          FR
        </span>
      </div>

      <motion.span
        key={lang}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.15 }}
        className="ml-0.5 inline-block rounded-xs bg-foreground/10 px-1 py-0.5 text-[10px] font-semibold text-foreground uppercase"
      >
        {lang}
      </motion.span>
    </button>
  );
}
