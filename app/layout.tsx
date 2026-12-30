import "../global.css";
import { Inter } from "next/font/google";
import LocalFont from "next/font/local";
import { Metadata } from "next";
import { ThemeProvider } from "./context/theme-context";
import { Footer } from "./components/footer";

// Dev-only annotation toolbar: never shipped to production visitors.
const AgentationWrapper =
  process.env.NODE_ENV === "development"
    ? require("./components/agentation-wrapper").AgentationWrapper
    : () => null;

export const metadata: Metadata = {
  metadataBase: new URL("https://itks.in"),
  title: {
    default:
      "Infinity Turnkey Solutions (ITKS) | Interior Design, Architecture & Turnkey Contracting",
    template: "%s | ITKS — Infinity Turnkey Solutions",
  },
  description:
    "Infinity Turnkey Solutions (ITKS) delivers interior design, architecture, project management and contracting for residential, commercial, hospitality and healthcare spaces.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Infinity Turnkey Solutions (ITKS)",
    description:
      "Interior design, architecture, project management and contracting for residential, commercial, hospitality and healthcare spaces.",
    url: "https://itks.in/",
    siteName: "Infinity Turnkey Solutions",
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: "Infinity Turnkey Solutions (ITKS)",
    description:
      "Interior design, architecture, project management and contracting.",
    card: "summary",
  },
  icons: {
    shortcut: "/favicon.png",
  },
};
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const calSans = LocalFont({
  src: "../public/fonts/CalSans-SemiBold.ttf",
  variable: "--font-calsans",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={[inter.variable, calSans.variable].join(" ")} suppressHydrationWarning>
      <body
        className={`bg-white dark:bg-black transition-colors duration-300 ${
          process.env.NODE_ENV === "development" ? "debug-screens" : undefined
        }`}
      >
        <ThemeProvider>
          {children}
          <Footer />
          <AgentationWrapper />
        </ThemeProvider>
      </body>
    </html>
  );
}
