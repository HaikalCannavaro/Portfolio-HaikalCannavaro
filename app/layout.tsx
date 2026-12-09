import "./globals.css";
import type { Metadata } from "next";
import localFont from "next/font/local";
import SplashScreen from '../components/brand/SplashScreen';
import { baseOpenGraph, siteDescription, siteName, siteUrl } from "../lib/site";

const hero = localFont({
  src: "./fonts/PressStart2P.woff2",
  weight: "400",
  display: "swap",
  variable: "--font-hero",
  adjustFontFallback: false,
  fallback: ["Arial", "sans-serif"],
});

const copy = localFont({
  src: "./fonts/BricolageGrotesque.woff2",
  weight: "200 800",
  display: "swap",
  variable: "--font-copy",
});

const meta = localFont({
  src: "./fonts/IBMPlexMono.woff2",
  weight: "400",
  display: "swap",
  variable: "--font-meta",
  adjustFontFallback: false,
  fallback: ["monospace"],
});

// Canonical URLs and og:url are set per page, because values here would be inherited by every route.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteName, template: "%s · Haikal Cannavaro" },
  description: siteDescription,
  openGraph: { ...baseOpenGraph, title: siteName, description: siteDescription },
  twitter: { card: "summary_large_image" },
};

interface RootLayoutProps {
  children: React.ReactNode;
}

const RootLayout: React.FC<RootLayoutProps> = ({ children }) => {
  return (
    <html lang="en" className={`${hero.variable} ${copy.variable} ${meta.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function () {
          var root = document.documentElement;
          var seen = false;
          try { root.dataset.theme = localStorage.getItem('haikal-portfolio-theme') === 'dark' ? 'dark' : 'light'; }
          catch { root.dataset.theme = 'light'; }
          try { seen = sessionStorage.getItem('hc-portfolio-splash-seen') === '1'; } catch {}
          // Only the home page opens with the splash; deep links to stories and /projects show their content right away.
          var home = location.pathname === '/';
          if (home && !seen && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) root.dataset.splash = 'pending';
        })();` }} />
      </head>
      <body>
        <SplashScreen>{children}</SplashScreen>
      </body>
    </html>
  );
};

export default RootLayout;
