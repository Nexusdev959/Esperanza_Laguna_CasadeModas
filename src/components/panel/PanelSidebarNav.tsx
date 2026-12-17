"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { PanelLink } from "./panel-sidebar";

interface PanelSidebarNavProps {
  links: PanelLink[];
  isDark: boolean;
  isCollapsed: boolean;
  onMobileClose: () => void;
}

export function PanelSidebarNav({ links, isDark, isCollapsed, onMobileClose }: PanelSidebarNavProps) {
  return (
    <nav className="flex-1 py-5 px-3 space-y-1.5 overflow-y-auto overflow-x-hidden relative z-10 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
      {links.map((link) => {
        const isActive = link.active;
        const Icon = link.icon;
        const Item = link.href ? Link : "button";

        return (
          <Item
            key={link.key}
            href={link.href as string}
            aria-label={link.label}
            aria-current={isActive ? "page" : undefined}
            onClick={() => {
              link.onClick?.();
              onMobileClose();
            }}
            className={`w-full flex items-center px-3 py-2.5 text-[13px] rounded-xl transition-all duration-200 relative group font-sans ${
              isActive
                ? isDark
                  ? "text-[#f2f6f4] font-medium"
                  : "text-[#0d2a23] font-semibold"
                : isDark
                  ? "text-[#7e8f89] hover:text-[#e0eee9] hover:bg-white/[0.03] font-normal"
                  : "text-[#5e6e68] hover:text-[#0d2a23] hover:bg-black/[0.03] font-medium"
            } ${isCollapsed && window.innerWidth >= 768 ? "justify-center" : "space-x-3"}`}
          >
            {isActive && (
              <motion.div
                layoutId="activePanelTab"
                className={`absolute inset-0 rounded-xl ${
                  isDark
                    ? "bg-gradient-to-r from-[#2ec4a6]/20 to-[#2ec4a6]/5 border border-[#2ec4a6]/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]"
                    : "bg-gradient-to-r from-[#2ec4a6]/25 to-[#2ec4a6]/10 border border-[#2ec4a6]/40 shadow-[inset_0_1px_1px_rgba(255,255,255,0.8),_0_2px_8px_rgba(46,196,166,0.15)]"
                }`}
                initial={false}
                transition={{ type: "spring", stiffness: 320, damping: 30 }}
              />
            )}

            {isActive && (
              <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-4 bg-[#2ec4a6] rounded-r-full shadow-[0_0_8px_#2ec4a6]" />
            )}

            <Icon
              className={`w-4 h-4 z-10 shrink-0 transition-colors ${
                isActive
                  ? isDark
                    ? "text-[#2ec4a6]"
                    : "text-[#156e5c]"
                  : isDark
                    ? "text-[#7e8f89] group-hover:text-[#2ec4a6]"
                    : "text-[#627770] group-hover:text-[#156e5c]"
              }`}
            />

            {(!isCollapsed || window.innerWidth < 768) && (
              <span className="z-10 truncate tracking-tight">{link.label}</span>
            )}

            {isCollapsed && window.innerWidth >= 768 && (
              <div
                className={`absolute left-full ml-3 px-2.5 py-1 backdrop-blur-md text-xs rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 shadow-xl transition-opacity border ${
                  isDark
                    ? "bg-[#0b1411]/95 border-[#2ec4a6]/30 text-[#f2f6f4]"
                    : "bg-[#ffffff]/95 border-[#2ec4a6]/30 text-[#1b2622]"
                }`}
              >
                {link.label}
              </div>
            )}
          </Item>
        );
      })}
    </nav>
  );
}
