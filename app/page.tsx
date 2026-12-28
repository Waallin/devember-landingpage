import type { Metadata, Viewport } from "next";
import { Matning } from "@/components/devember/Matning";
import { HeadlineTestScript } from "@/components/devember/Rubriktest";
import { Startsida } from "@/components/devember/Startsida";
import { ThemeScript } from "@/components/devember/Theme";
import { meta } from "@/lib/startsida";
import "./devember.css";
import "./startsida.css";

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: "https://devember.se/",
    locale: "sv_SE",
    type: "website",
    images: [{ url: meta.image, width: 1200, height: 630, alt: meta.imageAlt }],
  },
  twitter: { card: "summary_large_image", title: meta.title, description: meta.description, images: [meta.image] },
};

export const viewport: Viewport = { themeColor: "#191918" };

export default function Home() {
  return (
    <div className="dl-root sp-root" lang="sv" suppressHydrationWarning>
      <ThemeScript />
      <HeadlineTestScript />
      <Startsida />
      <Matning />
    </div>
  );
}
