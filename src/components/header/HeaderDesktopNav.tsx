"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FOCUS, NAV_LINKS, SERVICE_GROUPS, SERVICES_KEY, matches } from "./headerConfig";

export function HeaderDesktopNav(props: {
  pathname: string;
  isDark: boolean;
  activeNav: string | null;
  servicesActive: boolean;
  indicatorKey: string | null;
  setHoveredNav: (k: string | null) => void;
  isServicesOpen: boolean;
  setIsServicesOpen: React.Dispatch<React.SetStateAction<boolean>>;
  servicesRef: React.RefObject<HTMLDivElement | null>;
  servicesButtonRef: React.RefObject<HTMLButtonElement | null>;
  servicesTimer: React.MutableRefObject<ReturnType<typeof setTimeout> | undefined>;
  lastPointer: React.MutableRefObject<string>;
  hoverServices: (open: boolean) => (e: React.PointerEvent) => void;
}) {
  const { pathname, isDark, activeNav, servicesActive, indicatorKey, setHoveredNav, isServicesOpen, setIsServicesOpen, servicesRef, servicesButtonRef, servicesTimer, lastPointer, hoverServices } = props;

  const navTextClass = (active: boolean) =>
    active
      ? isDark ? "text-[#f0f4f2] font-semibold" : "text-[#0d2a23] font-semibold"
      : isDark ? "text-stone-400 hover:text-[#2ec4a6]" : "text-stone-600 hover:text-[#187563]";

  const indicator = (key: string) =>
    indicatorKey === key && (
      <motion.span layoutId="activeHeaderThread" className="absolute bottom-0 inset-x-3 h-[2px] bg-gradient-to-r from-transparent via-[#2ec4a6] to-transparent shadow-[0_0_8px_#2ec4a6]" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
    );

  return (
    <nav aria-label="Principal" className="hidden lg:flex items-center gap-1 ml-4" onPointerLeave={() => setHoveredNav(null)}>
      {NAV_LINKS.map((link) => (
        <Link key={link.path} href={link.path} aria-current={pathname === link.path ? "page" : undefined} onPointerEnter={() => setHoveredNav(link.path)} className={`relative px-3 py-2 rounded-full text-sm tracking-wide transition-colors duration-200 font-sans ${FOCUS} ${navTextClass(activeNav === link.path)}`}>
          <span>{link.label}</span>
          {indicator(link.path)}
        </Link>
      ))}
      <div
        ref={servicesRef}
        className="relative"
        onPointerEnter={(e) => { setHoveredNav(SERVICES_KEY); hoverServices(true)(e); }}
        onPointerLeave={hoverServices(false)}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setIsServicesOpen(false)}
      >
        <button
          ref={servicesButtonRef}
          type="button"
          aria-expanded={isServicesOpen}
          aria-controls="services-menu"
          onPointerDown={(e) => (lastPointer.current = e.pointerType)}
          onClick={(e) => {
            clearTimeout(servicesTimer.current);
            const mouseClick = lastPointer.current === "mouse" && e.detail > 0;
            setIsServicesOpen((open) => mouseClick || !open);
          }}
          className={`relative flex items-center gap-1 px-3 py-2 rounded-full text-sm tracking-wide transition-colors duration-200 font-sans ${FOCUS} ${navTextClass(servicesActive)}`}
        >
          <span>Servicios</span>
          <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isServicesOpen ? "rotate-180" : ""}`} />
          {indicator(SERVICES_KEY)}
        </button>
        <AnimatePresence>
          {isServicesOpen && (
            <motion.div id="services-menu" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1, transition: { type: "spring", duration: 0.25, bounce: 0.3 } }} exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.15 } }} className="absolute left-0 top-full pt-3 origin-top-left">
              <div className={`w-[520px] grid grid-cols-2 gap-2 p-3 rounded-2xl border backdrop-blur-2xl shadow-2xl ${isDark ? "bg-[#070b09]/95 border-white/[0.08]" : "bg-white/95 border-stone-200"}`}>
                {SERVICE_GROUPS.map((group) => (
                  <div key={group.title}>
                    <p className="px-3 pt-2 pb-1 text-[10px] font-sans font-medium tracking-[0.16em] uppercase text-foreground/50">{group.title}</p>
                    <ul>
                      {group.links.map((link) => (
                        <li key={link.path}>
                          <Link href={link.path} aria-current={matches(pathname, link.path) ? "page" : undefined} onClick={() => setIsServicesOpen(false)} className={`block px-3 py-2.5 rounded-xl transition-colors ${FOCUS} ${matches(pathname, link.path) ? "bg-[#2ec4a6]/15" : isDark ? "hover:bg-white/[0.04]" : "hover:bg-black/[0.04]"}`}>
                            <span className={`block text-sm font-sans font-medium ${matches(pathname, link.path) ? "text-[#2ec4a6]" : "text-foreground"}`}>{link.label}</span>
                            <span className="block mt-0.5 text-xs font-sans text-foreground/55">{link.description}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
