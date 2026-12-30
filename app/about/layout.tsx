import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "About Infinity Turnkey Solutions (ITKS) — interior design, architecture, project management and contracting, led by founder Amit Chawla.",
  alternates: { canonical: "/about/" },
  openGraph: {
    title: "About Us | ITKS — Infinity Turnkey Solutions",
    description: "About Infinity Turnkey Solutions (ITKS) — interior design, architecture, project management and contracting, led by founder Amit Chawla.",
    url: "https://itks.in/about/",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
