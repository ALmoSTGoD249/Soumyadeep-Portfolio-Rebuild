import type { Metadata } from "next";
import "./globals.css";
import ThemeToggle from "./components/theme-toggle";

export const metadata: Metadata = {
  title: "Soumyadeep Maity — Cloud & Platform Engineer",
  description: "Soumyadeep Maity is an Associate System Engineer focused on Azure DevOps, cloud platforms, software and self-hosted systems.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-theme="dark"><body>{children}<ThemeToggle /></body></html>;
}
