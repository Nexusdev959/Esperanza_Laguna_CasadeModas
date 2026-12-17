import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Footer } from "@/components/footer";
import { NotificationProvider } from "@/components/ui/notification-provider";
import { Header } from "@/components/header";
import { WhatsAppFloat } from "@/components/whatsapp-button";
import { Analytics } from "@/components/analytics";
import { CinematicPreloader } from "@/components/ui/CinematicPreloader";
import { GoogleProvider } from "@/components/ui/google-provider";
import { LocalAtelierJsonLd } from "@/components/seo/AtelierJsonLd";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://esperanzalaguna.com";
const DEFAULT_DESC =
  "Casa de Modas en Medellín, Antioquia. Confección de uniformes reglamentarios, insignias bordadas, cintas de nombre y parches para Conquistadores, Aventureros y Guías Mayores con envíos a toda Antioquia y Colombia.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Esperanza Laguna — Uniformes e Insignias en Medellín",
    template: "%s | Esperanza Laguna — Uniformes e Insignias en Medellín",
  },
  description: DEFAULT_DESC,
  keywords: [
    "uniformes Medellín",
    "insignias bordadas Antioquia",
    "cintas de nombre conquistadores Medellín",
    "confección de uniformes Antioquia",
    "parches bordados Colombia",
    "uniformes conquistadores Medellín",
    "uniformes aventureros Antioquia",
    "Esperanza Laguna",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Esperanza Laguna — Uniformes e Insignias en Medellín",
    description: DEFAULT_DESC,
    url: SITE_URL,
    siteName: "Esperanza Laguna",
    locale: "es_CO",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `if (typeof window !== "undefined" && typeof window.__name === "undefined") { window.__name = function(target, value) { return target; }; }`,
          }}
        />
      </head>
      <body className={`${jakartaSans.className} antialiased min-h-screen flex flex-col selection:bg-primary/20 overflow-y-scroll`}>
        <LocalAtelierJsonLd />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <NotificationProvider>
            <GoogleProvider>
              <CinematicPreloader />
              <Header />
              {children}
              <Footer />
              <WhatsAppFloat />
              <Analytics />
            </GoogleProvider>
          </NotificationProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
