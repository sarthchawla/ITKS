import "../global.css";
import { Inter } from "next/font/google";
import LocalFont from "next/font/local";
import { Metadata } from "next";
import { ThemeProvider } from "./context/theme-context";
import { AgentationWrapper } from "./components/agentation-wrapper";

export const metadata: Metadata = {
  title: {
    default: "itks.in",
    template: "%s | itks.in",
  },
  description: "Transforming spaces into extraordinary experience through innovative interior design, architecture and comprehensive project management.",
  openGraph: {
    title: "itks.in",
    description: "Transforming spaces into extraordinary experience through innovative interior design, architecture and comprehensive project management.",
    url: "https://itks.in",
    siteName: "itks.in",
    images: [
      {
        url: "https://itks.in/favicon.png",
        width: 1920,
        height: 1080,
      },
    ],
    locale: "en-US",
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
    title: "itks",
    card: "summary_large_image",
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
          <AgentationWrapper />
        </ThemeProvider>
      </body>
    </html>
  );
}
