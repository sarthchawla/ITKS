import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Projects",
  description: "Selected residential, commercial, hospitality, entertainment and healthcare projects by Infinity Turnkey Solutions (ITKS).",
  alternates: { canonical: "/projects/" },
  openGraph: {
    title: "Our Projects | ITKS — Infinity Turnkey Solutions",
    description: "Selected residential, commercial, hospitality, entertainment and healthcare projects by Infinity Turnkey Solutions (ITKS).",
    url: "https://itks.in/projects/",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
