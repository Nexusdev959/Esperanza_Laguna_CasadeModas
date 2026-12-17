"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight, Menu, X, type LucideIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { UserProfileCard } from "@/components/ui/user-profile-card";
import { PanelSidebarWeave } from "./PanelSidebarWeave";
import { PanelSidebarNav } from "./PanelSidebarNav";
import { PanelSidebarFooter } from "./PanelSidebarFooter";

export type PanelLink = {
  key: string;
  icon: LucideIcon;
  label: string;
  /** Navega a otra ruta (admin) o, sin href, ejecuta onClick (pestañas de Mi Cuenta) */
  href?: string;
  onClick?: () => void;
  active: boolean;
};

/** Menú lateral textil compartido por el panel de administración y el de cliente. */
export function PanelSidebar({ links, settingsHref }: { links: PanelLink[]; settingsHref?: string }) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (window.innerWidth < 768) {
      setIsCollapsed(true);
    }
  }, []);

  const isDark = mounted ? resolvedTheme === "dark" : true;
  const closeOnMobile = () => {
    if (window.innerWidth < 768) setIsCollapsed(true);
  };

  return (
    <>
      {mounted && (
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="md:hidden fixed top-3 left-4 z-50 p-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border-color)] text-[var(--foreground)] shadow-sm"
          aria-label="Alternar menú"
        >
          {isCollapsed ? <Menu className="w-5 h-5" /> : <X className="w-5 h-5" />}
        </button>
      )}

      {mounted && !isCollapsed && (
        <div
          onClick={() => setIsCollapsed(true)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden transition-opacity"
        />
      )}

      <aside
        className={`fixed md:relative inset-y-0 left-0 flex flex-col shrink-0 h-full select-none z-40 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isCollapsed ? "-translate-x-full md:translate-x-0 md:w-20 w-64" : "translate-x-0 w-64"
        } ${
          isDark
            ? "bg-[#060a08] text-[#f0f4f2] shadow-[4px_0_24px_rgba(0,0,0,0.8)] md:shadow-none"
            : "bg-[#fbfcfb] text-[#1b2622] shadow-[4px_0_24px_rgba(0,0,0,0.1)] md:shadow-none"
        }`}
      >
        <PanelSidebarWeave isDark={isDark} />

        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          aria-label={isCollapsed ? "Expandir menú" : "Colapsar menú"}
          className={`hidden md:flex absolute -right-3.5 top-9 w-7 h-7 rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all items-center justify-center z-40 group ${
            isDark
              ? "bg-[#0b1411] border border-[#d4af37]/70 text-[#f2f6f4] shadow-[0_4px_12px_rgba(0,0,0,0.7),_0_0_8px_rgba(46,196,166,0.3)]"
              : "bg-[#ffffff] border border-[#b38f39] text-[#1b2622] shadow-[0_4px_12px_rgba(0,0,0,0.12),_0_0_6px_rgba(46,196,166,0.25)]"
          }`}
        >
          <span
            className={`absolute inset-0 rounded-full border border-dashed pointer-events-none ${
              isDark ? "border-[#d4af37]/50 [stroke-dasharray:2_2]" : "border-[#b38f39]/60 [stroke-dasharray:2_2]"
            }`}
          />
          {isCollapsed ? (
            <ChevronRight className={`w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 ${isDark ? "text-[#2ec4a6]" : "text-[#187563]"}`} />
          ) : (
            <ChevronLeft className={`w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5 ${isDark ? "text-[#2ec4a6]" : "text-[#187563]"}`} />
          )}
        </button>

        <div className="relative z-10 w-full mt-12 md:mt-0">
          <UserProfileCard isCollapsed={isCollapsed} />
        </div>

        <PanelSidebarNav links={links} isDark={isDark} isCollapsed={isCollapsed} onMobileClose={closeOnMobile} />

        <PanelSidebarFooter
          settingsHref={settingsHref}
          pathname={pathname}
          isDark={isDark}
          isCollapsed={isCollapsed}
          mounted={mounted}
          onToggleTheme={() => setTheme(isDark ? "light" : "dark")}
          onMobileClose={closeOnMobile}
        />
      </aside>
    </>
  );
}
