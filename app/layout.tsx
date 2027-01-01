import type { Metadata } from "next";
import { Inter } from "next/font/google";
import logo from "../assets/logo/BNHC_logo.png";
import FloatingActions from "../components/FloatingActions";
import SiteFooter from "../components/SiteFooter";
import {
  SEO_KEYWORDS,
  SITE_NAME,
  SITE_URL,
  SOCIAL_PREVIEW_IMAGE,
} from "./seo-config";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Home Nursing Care in Jaipur | Best Nursing Home Care",
    template: "%s | Best Nursing Home Care Jaipur",
  },
  description:
    "Home nursing, doctor visits, 24-hour nursing staff, physiotherapy, and family care support in Mansarovar, Jaipur. Call +91 96022 19998.",
  applicationName: SITE_NAME,
  icons: {
    icon: logo.src,
    shortcut: logo.src,
    apple: logo.src,
  },
  keywords: SEO_KEYWORDS,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Home Nursing Care in Jaipur | Best Nursing Home Care",
    description:
      "Home nursing, doctor visits, and care support for families in Mansarovar, Jaipur.",
    type: "website",
    locale: "en_IN",
    siteName: SITE_NAME,
    url: "/",
    images: [SOCIAL_PREVIEW_IMAGE],
  },
  twitter: {
    card: "summary",
    title: "Home Nursing Care in Jaipur | Best Nursing Home Care",
    description:
      "Home nursing, doctor visits, and care support for families in Mansarovar, Jaipur.",
    images: [SOCIAL_PREVIEW_IMAGE.url],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        {children}
        <SiteFooter />
        <FloatingActions />
      </body>
    </html>
  );
}
