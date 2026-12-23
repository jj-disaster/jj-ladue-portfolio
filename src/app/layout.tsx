import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bodoni-moda/opsz.css";
import "@fontsource-variable/bodoni-moda/opsz-italic.css";
import "@fontsource-variable/schibsted-grotesk/index.css";
import "./globals.css";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: {
    default: "JJ LaDue — jj_disaster",
    template: "%s — JJ LaDue",
  },
  description:
    "jj_disaster (JJ LaDue) is a Los Angeles based new media artist and creative technologist working in real-time computing, live visuals, and interactive installation.",
};

export const viewport: Viewport = {
  themeColor: "#F2F2EE",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteNav />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
