"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BRAND_BUTTON, FOCUS, NAV_LINKS, SERVICE_GROUPS, matches } from "./headerConfig";

export function HeaderMobileMenu({
  pathname,
  isDark,
  activeNav,
  searchForm,
  onClose,
}: {
  pathname: string;
  isDark: boolean;
  activeNav: string | null;
  searchForm: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <motion.div
      id="mobile-menu"
      initial={{ opacity: 0, y: -10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.98 }}
      transition={{ duration: 0.2 }}
      className={`lg:hidden mt-2 p-4 rounded-2xl border backdrop-blur-2xl flex flex-col gap-4 shadow-2xl max-h-[calc(100dvh-8rem)] overflow-y-auto overscroll-contain ${
        isDark ? "bg-[#070b09]/95 border-white/[0.08]" : "bg-white/95 border-stone-200"
      }`}
    >
      {searchForm}
      <nav aria-label="Principal móvil" className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeNav === link.path;
            return (
              <Link
                key={link.path}
                href={link.path}
                aria-current={pathname === link.path ? "page" : undefined}
                onClick={onClose}
                className={`px-4 py-3 rounded-xl text-sm font-sans transition-colors ${FOCUS} ${
                  isActive ? "bg-[#2ec4a6]/15 text-[#2ec4a6] font-semibold" : isDark ? "text-stone-300 hover:bg-white/[0.04]" : "text-stone-700 hover:bg-black/[0.04]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {SERVICE_GROUPS.map((group) => (
          <div key={group.title} className="pt-3 border-t border-stone-200 dark:border-white/10">
            <p className="px-4 pb-1 text-[10px] font-sans font-medium tracking-[0.16em] uppercase text-foreground/50">{group.title}</p>
            {group.links.map((link) => {
              const isActive = matches(pathname, link.path);
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  aria-current={isActive ? "page" : undefined}
                  onClick={onClose}
                  className={`block px-4 py-2.5 rounded-xl transition-colors ${FOCUS} ${isActive ? "bg-[#2ec4a6]/15" : isDark ? "hover:bg-white/[0.04]" : "hover:bg-black/[0.04]"}`}
                >
                  <span className={`block text-sm font-sans ${isActive ? "text-[#2ec4a6] font-semibold" : isDark ? "text-stone-300" : "text-stone-700"}`}>{link.label}</span>
                  <span className="block mt-0.5 text-xs font-sans text-foreground/55">{link.description}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
      <Link href="/quotes" onClick={onClose} className={`w-full text-center px-5 py-3.5 text-sm ${BRAND_BUTTON} ${FOCUS}`}>
        Cotizar para mi club
      </Link>
    </motion.div>
  );
}
