import type { Metadata } from "next";
import MobilePortfolio from "../components/mobile/MobilePortfolio";
import DesktopPortfolio from "../components/desktop/DesktopPortfolio";
import { baseOpenGraph, siteDescription, siteName } from "../lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { ...baseOpenGraph, url: "/", title: siteName, description: siteDescription },
};

export default function Home() {
  return <><MobilePortfolio /><DesktopPortfolio /></>;
}
