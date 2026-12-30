import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Infinity Turnkey Solutions (ITKS) — how we collect, use and safeguard your information.",
  alternates: { canonical: "/privacy/" },
  openGraph: {
    title: "Privacy Policy | ITKS — Infinity Turnkey Solutions",
    description: "Privacy policy for Infinity Turnkey Solutions (ITKS) — how we collect, use and safeguard your information.",
    url: "https://itks.in/privacy/",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
