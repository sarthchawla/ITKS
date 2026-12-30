import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Interior design, architecture design, project management and contracting services from Infinity Turnkey Solutions (ITKS), from consultation to handover.",
  alternates: { canonical: "/services/" },
  openGraph: {
    title: "Our Services | ITKS — Infinity Turnkey Solutions",
    description: "Interior design, architecture design, project management and contracting services from Infinity Turnkey Solutions (ITKS), from consultation to handover.",
    url: "https://itks.in/services/",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
