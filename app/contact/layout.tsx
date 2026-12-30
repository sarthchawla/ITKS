import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Infinity Turnkey Solutions (ITKS) about your interior, architecture or turnkey project — call +91-9999-207-909 or email info@itks.in.",
  alternates: { canonical: "/contact/" },
  openGraph: {
    title: "Contact Us | ITKS — Infinity Turnkey Solutions",
    description: "Contact Infinity Turnkey Solutions (ITKS) about your interior, architecture or turnkey project — call +91-9999-207-909 or email info@itks.in.",
    url: "https://itks.in/contact/",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
