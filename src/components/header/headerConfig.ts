import { getSessionUser } from "@/lib/api";

export const NAV_LINKS = [
  { path: "/", label: "Inicio", match: ["/"] },
  { path: "/catalogo", label: "Catálogo", match: ["/catalogo", "/products"] },
];

export const SERVICE_GROUPS = [
  {
    title: "Antes de comprar",
    links: [
      { path: "/arma-tu-uniforme", label: "Arma tu uniforme", description: "Explora cada pieza y su uso reglamentario" },
      { path: "/clubes", label: "Para directores de club", description: "Cómo funciona un pedido de club" },
      { path: "/quotes", label: "Cotiza para tu club", description: "Pedidos por cantidad, con tallas" },
    ],
  },
  {
    title: "Después de comprar",
    links: [
      { path: "/track-order", label: "Rastrea tu pedido", description: "Consulta el estado de tu envío" },
      { path: "/contact", label: "Soporte", description: "Preguntas frecuentes y contacto" },
    ],
  },
];

export const SERVICES_KEY = "servicios";
export const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2ec4a6]";
export const BRAND_BUTTON = "rounded-full bg-[#1c785f] hover:bg-[#166450] dark:bg-[#d4af37] dark:hover:bg-[#e2c275] text-white dark:text-[#0b1410] font-sans font-semibold tracking-wide transition-colors";
export const subscribeNever = () => () => {};

export const readUserRoute = () => {
  const user = getSessionUser();
  if (!user) return "/login";
  return user.role === "ADMIN" || user.role === "SUPERADMIN" ? "/admin" : "/account";
};

export const matches = (pathname: string, path: string) =>
  path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`);
