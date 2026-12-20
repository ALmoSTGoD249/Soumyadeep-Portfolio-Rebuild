import type { Metadata } from "next";
import "./globals.css";
import ThemeToggle from "./components/theme-toggle";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
const socialPreview = siteUrl ? [`${siteUrl}/api/og`] : undefined;

export const metadata: Metadata = {
  title: "Soumyadeep Maity — Cloud & Platform Engineer",
  description: "Soumyadeep Maity is an Associate System Engineer focused on Azure DevOps, cloud platforms, software and self-hosted systems.",
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  applicationName: "Soumyadeep Maity — Portfolio",
  keywords: ["Soumyadeep Maity", "Cloud Engineer", "Azure DevOps", "Platform Engineering", "Software Engineer", "Kolkata"],
  openGraph: {
    title: "Soumyadeep Maity — Cloud & Platform Engineer",
    description: "Building cloud systems and useful software, from platform foundations to the products people use.",
    type: "website",
    siteName: "Soumyadeep Maity",
    locale: "en_IN",
    images: socialPreview,
  },
  twitter: {
    card: "summary_large_image",
    title: "Soumyadeep Maity — Cloud & Platform Engineer",
    description: "Building cloud systems and useful software, from platform foundations to the products people use.",
    images: socialPreview,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-theme="dark"><body>{children}<ThemeToggle /></body></html>;
}
