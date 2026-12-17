"use client";

import Link from "next/link";
import { Settings, LogOut, Sun, Moon, Store } from "lucide-react";
import { api, setSessionUser } from "@/lib/api";

interface PanelSidebarFooterProps {
  settingsHref?: string;
  pathname: string;
  isDark: boolean;
  isCollapsed: boolean;
  mounted: boolean;
  onToggleTheme: () => void;
  onMobileClose: () => void;
}

export function PanelSidebarFooter({
  settingsHref,
  pathname,
  isDark,
  isCollapsed,
  mounted,
  onToggleTheme,
  onMobileClose,
}: PanelSidebarFooterProps) {
  const iconBtnClass = isDark
    ? "text-[#7e8f89] hover:text-[#f2f6f4] hover:bg-white/[0.04]"
    : "text-[#5e6e68] hover:text-[#1b2622] hover:bg-black/[0.04]";

  return (
    <div
      className={`p-3.5 border-t relative z-10 flex items-center transition-colors ${
        isDark ? "border-white/[0.06] bg-[#060a08]/80" : "border-stone-200 bg-[#fbfcfb]/80"
      } ${isCollapsed && window.innerWidth >= 768 ? "flex-col space-y-3" : "justify-around"}`}
    >
      {settingsHref && (
        <Link
          href={settingsHref}
          onClick={onMobileClose}
          aria-label="Configuración"
          className={`p-2 rounded-xl transition-colors relative group ${
            pathname.startsWith(settingsHref) ? "text-[#2ec4a6] bg-[#2ec4a6]/10" : iconBtnClass
          }`}
        >
          <Settings className="w-4 h-4 shrink-0" />
        </Link>
      )}

      <Link
        href="/"
        aria-label="Ir a la tienda"
        className={`p-2 rounded-xl transition-colors relative group ${iconBtnClass}`}
      >
        <Store className="w-4 h-4 shrink-0" />
      </Link>

      {mounted && (
        <button
          onClick={onToggleTheme}
          aria-label="Cambiar tema visual"
          className={`p-2 rounded-xl transition-colors relative group ${iconBtnClass}`}
        >
          {isDark ? (
            <Sun className="w-4 h-4 shrink-0 text-amber-300" />
          ) : (
            <Moon className="w-4 h-4 shrink-0 text-emerald-800" />
          )}
        </button>
      )}

      <button
        onClick={async () => {
          await api.post("/auth/logout").catch(() => {});
          setSessionUser(null);
          window.location.replace("/");
        }}
        aria-label="Cerrar sesión"
        className="p-2 text-rose-500 hover:bg-rose-500/10 rounded-xl transition-colors relative group"
      >
        <LogOut className="w-4 h-4 shrink-0" />
      </button>
    </div>
  );
}
