"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, Moon, Sun, User, X } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { api } from "@/lib/api";
import { isPanelRoute } from "@/components/panel/panel-user";
import { Cart } from "./cart";
import { BRAND_BUTTON, FOCUS, NAV_LINKS, SERVICE_GROUPS, SERVICES_KEY, matches, readUserRoute, subscribeNever } from "./header/headerConfig";
import { HeaderDesktopNav } from "./header/HeaderDesktopNav";
import { HeaderMobileMenu } from "./header/HeaderMobileMenu";
import { HeaderSearchForm } from "./header/HeaderSearchForm";

export function Header() {
  const { setTheme, resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribeNever, () => true, () => false);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const userRoute = mounted ? readUserRoute() : "/login";
  const [bannerMessage, setBannerMessage] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);
  const servicesTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const lastPointer = useRef("mouse");
  const router = useRouter();

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setIsMobileMenuOpen(false); setIsSearchOpen(false); setIsServicesOpen(false);
  }

  useEffect(() => {
    api.get("/settings").then((res) => { if (res.data?.bannerMessage) setBannerMessage(res.data.bannerMessage); }).catch(() => {});
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isServicesOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setIsServicesOpen(false); servicesButtonRef.current?.focus(); } };
    const onDown = (e: PointerEvent) => { if (!servicesRef.current?.contains(e.target as Node)) setIsServicesOpen(false); };
    document.addEventListener("keydown", onKey); document.addEventListener("pointerdown", onDown);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("pointerdown", onDown); };
  }, [isServicesOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [isMobileMenuOpen]);

  if (isPanelRoute(pathname)) return null;

  const isDark = mounted ? resolvedTheme === "dark" : true;
  const servicesActive = SERVICE_GROUPS.some((g) => g.links.some((l) => matches(pathname, l.path)));
  const activeNav = servicesActive ? SERVICES_KEY : NAV_LINKS.find((l) => l.match.some((p) => matches(pathname, p)))?.path ?? null;
  const hoverServices = (open: boolean) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(servicesTimer.current);
    servicesTimer.current = setTimeout(() => setIsServicesOpen(open), open ? 100 : 200);
  };

  const searchForm = (mobile: boolean) => (
    <HeaderSearchForm mobile={mobile} searchTerm={searchTerm} setSearchTerm={setSearchTerm} isSearchOpen={isSearchOpen} setIsSearchOpen={setIsSearchOpen} onSearch={(term) => { setIsSearchOpen(false); setSearchTerm(""); router.push(`/catalogo?q=${encodeURIComponent(term)}`); }} />
  );

  return (
    <MotionConfig reducedMotion="user">
      {bannerMessage && (
        <div className="fixed top-0 inset-x-0 z-[60] bg-gradient-to-r from-[#0b1714] via-[#163a30] to-[#0b1714] border-b border-[#2ec4a6]/20 text-[#a3ecd8] text-center text-xs font-sans tracking-[0.16em] uppercase py-1.5 px-4 font-medium backdrop-blur-md">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#2ec4a6] mr-2 animate-pulse" />{bannerMessage}
        </div>
      )}
      <header className={`fixed inset-x-0 mx-auto z-50 w-[94%] max-w-7xl transition-all duration-300 motion-reduce:transition-none select-none ${bannerMessage ? (scrolled ? "top-10 sm:top-11" : "top-11 sm:top-13") : (scrolled ? "top-3 sm:top-4" : "top-5 sm:top-7")}`}>
        <div className={`relative rounded-2xl md:rounded-full px-4 sm:px-8 flex items-center gap-3 border backdrop-blur-2xl transition-[height,background-color,border-color] duration-300 motion-reduce:transition-[background-color] ${scrolled ? "h-16" : "h-20"} ${isDark ? `${scrolled ? "bg-[#070b09]/70" : "bg-[#070b09]/85"} border-white/[0.08] shadow-[0_12px_36px_rgba(0,0,0,0.7)]` : `${scrolled ? "bg-[#ffffff]/75" : "bg-[#ffffff]/90"} border-stone-200/80 shadow-[0_12px_32px_rgba(0,0,0,0.08)]`}`}>
          <div className="absolute inset-x-16 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/35 to-transparent pointer-events-none" />
          <Link href="/" aria-label="Esperanza Laguna, inicio" className={`flex items-center gap-3.5 group shrink-0 rounded-xl ${FOCUS}`}>
            <Image src="/logos/log1.png" alt="" width={47} height={56} sizes="56px" loading="eager" style={{ width: "auto" }} className={`w-auto object-contain transition-[height,transform] duration-300 group-hover:scale-105 drop-shadow-[0_2px_12px_rgba(212,175,55,0.3)] ${scrolled ? "h-10" : "h-12 sm:h-14"}`} />
            <div className="flex flex-col justify-center lg:hidden xl:flex">
              <Image src="/logos/log2.png" alt="Casa de modas Esperanza Laguna" width={106} height={36} sizes="106px" loading="eager" style={{ width: "auto" }} className={`w-auto object-contain dark:hidden transition-[height] duration-300 ${scrolled ? "h-7" : "h-8 sm:h-9"}`} />
              <Image src="/logos/log3.png" alt="Casa de modas Esperanza Laguna" width={106} height={36} sizes="106px" loading="eager" style={{ width: "auto" }} className={`w-auto object-contain hidden dark:block transition-[height] duration-300 ${scrolled ? "h-7" : "h-8 sm:h-9"}`} />
            </div>
          </Link>
          <HeaderDesktopNav pathname={pathname} isDark={isDark} activeNav={activeNav} servicesActive={servicesActive} indicatorKey={hoveredNav ?? activeNav} setHoveredNav={setHoveredNav} isServicesOpen={isServicesOpen} setIsServicesOpen={setIsServicesOpen} servicesRef={servicesRef} servicesButtonRef={servicesButtonRef} servicesTimer={servicesTimer} lastPointer={lastPointer} hoverServices={hoverServices} />
          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            {searchForm(false)}
            <Link href="/quotes" className={`hidden lg:inline-flex px-5 py-2 text-xs shrink-0 ${BRAND_BUTTON} ${FOCUS}`}>Cotizar</Link>
            <div className="flex items-center gap-0.5 sm:gap-1">
              {mounted && (
                <button onClick={() => setTheme(isDark ? "light" : "dark")} aria-label="Cambiar modo de tema claro u oscuro" className={`p-2.5 rounded-full hover:bg-black/5 dark:hover:bg-white/[0.08] text-foreground/80 transition-colors ${FOCUS}`}>
                  {isDark ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-emerald-800" />}
                </button>
              )}
              {mounted && (
                <Link href={userRoute} aria-label={userRoute === "/login" ? "Iniciar sesión" : "Mi cuenta"} className={`p-2.5 rounded-full hover:bg-black/5 dark:hover:bg-white/[0.08] text-foreground/80 hover:text-[#2ec4a6] transition-colors relative flex items-center justify-center ${FOCUS}`}>
                  <User className="w-4 h-4" />
                  {userRoute !== "/login" && <span className="absolute top-2 right-2 w-2 h-2 bg-[#2ec4a6] rounded-full shadow-[0_0_6px_#2ec4a6]" />}
                </Link>
              )}
            </div>
            <div className="pl-1 border-l border-stone-300 dark:border-white/10 flex items-center"><Cart /></div>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={isMobileMenuOpen} aria-controls="mobile-menu" className={`p-2.5 rounded-full lg:hidden text-foreground/80 hover:text-[#2ec4a6] hover:bg-black/5 dark:hover:bg-white/[0.08] transition-colors ${FOCUS}`}>
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        <AnimatePresence>{isMobileMenuOpen && <HeaderMobileMenu pathname={pathname} isDark={isDark} activeNav={activeNav} searchForm={searchForm(true)} onClose={() => setIsMobileMenuOpen(false)} />}</AnimatePresence>
      </header>
    </MotionConfig>
  );
}
