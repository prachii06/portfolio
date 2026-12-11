"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CornerDownLeft, Search } from "lucide-react";
import { PROFILE } from "@/data/profile";

interface CommandItem {
  label: string;
  href: string;
  external?: boolean;
}

const COMMANDS: CommandItem[] = [
  { label: "Home", href: "#hero" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Technologies", href: "#technologies" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
  { label: "GitHub", href: PROFILE.links.github, external: true },
  { label: "LinkedIn", href: PROFILE.links.linkedin, external: true },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filtered = COMMANDS.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (item: CommandItem) => {
    setOpen(false);
    setQuery("");
    if (item.external) {
      window.open(item.href, "_blank", "noopener,noreferrer");
    } else {
      const el = document.querySelector(item.href);
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#050505]/80 px-4 pt-[18vh] backdrop-blur-sm"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Quick Navigation"
        >
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md border border-[#303030] bg-[#080808] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[#1f1f1f] px-4 py-3">
              <Search className="h-4 w-4 text-[#666666]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section or link..."
                className="w-full bg-transparent font-mono text-xs text-[#F5F5F5] placeholder-[#666666] focus:outline-none"
              />
              <span className="font-mono text-[10px] text-[#666666]">ESC</span>
            </div>

            <ul className="max-h-64 overflow-y-auto py-2">
              {filtered.length === 0 ? (
                <li className="px-4 py-3 font-mono text-xs text-[#666666]">
                  No matching destination.
                </li>
              ) : (
                filtered.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => handleSelect(item)}
                      className="flex w-full items-center justify-between px-4 py-2.5 text-left font-mono text-xs text-[#A0A0A0] transition-colors hover:bg-[#121212] hover:text-[#F5F5F5]"
                    >
                      <span>{item.label}</span>
                      {item.external ? (
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#666666]" />
                      ) : (
                        <CornerDownLeft className="h-3.5 w-3.5 text-[#666666]" />
                      )}
                    </button>
                  </li>
                ))
              )}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

