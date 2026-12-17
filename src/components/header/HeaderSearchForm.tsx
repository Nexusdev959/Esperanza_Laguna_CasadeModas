"use client";

import { Search } from "lucide-react";

export function HeaderSearchForm({
  mobile,
  searchTerm,
  setSearchTerm,
  isSearchOpen,
  setIsSearchOpen,
  onSearch,
}: {
  mobile: boolean;
  searchTerm: string;
  setSearchTerm: (v: string) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (v: boolean) => void;
  onSearch: (term: string) => void;
}) {
  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        const term = searchTerm.trim();
        if (!term) return;
        onSearch(term);
        e.currentTarget.querySelector("input")?.blur();
      }}
      className={
        mobile
          ? "relative w-full"
          : `relative hidden lg:block transition-[width] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none ${isSearchOpen ? "w-56 xl:w-64" : "w-32"}`
      }
    >
      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-[#2ec4a6]" />
      <input
        type="search"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onFocus={() => setIsSearchOpen(true)}
        onBlur={() => !searchTerm.trim() && setIsSearchOpen(false)}
        onKeyDown={(e) => e.key === "Escape" && !searchTerm.trim() && e.currentTarget.blur()}
        placeholder={mobile ? "Busca insignias, uniformes, parches…" : "Buscar"}
        aria-label="Buscar productos"
        className={`w-full rounded-full border pl-10 pr-4 text-sm text-foreground placeholder:text-foreground/50 bg-black/[0.03] dark:bg-white/[0.04] border-stone-200 dark:border-white/10 focus:outline-none focus-visible:border-[#2ec4a6]/60 focus-visible:ring-2 focus-visible:ring-[#2ec4a6]/40 ${mobile ? "py-3" : "py-2"}`}
      />
    </form>
  );
}
