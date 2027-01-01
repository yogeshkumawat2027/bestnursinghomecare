import type { Metadata } from "next";
import { Inter } from "next/font/google";
import logo from "../assets/logo/BNHC_logo.png";
import FloatingActions from "../components/FloatingActions";
import SiteFooter from "../components/SiteFooter";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Best Nursing Home Care | Home Healthcare in Jaipur",
  description:
    "Compassionate home nursing, doctor visits, caregivers, physiotherapy, and medical support in Jaipur. Call Best Nursing Home Care at 96022 19998.",
  applicationName: "Best Nursing Home Care",
  icons: {
    icon: logo.src,
    shortcut: logo.src,
    apple: logo.src,
  },
  keywords: [
    "home nursing care Jaipur",
    "nursing care at home in Mansarovar",
    "doctor visit at home Jaipur",
    "caregiver at home Jaipur",
    "physiotherapy at home Jaipur",
    "Best Nursing Home Care",
  ],
  openGraph: {
    title: "Best Nursing Home Care | Jaipur",
    description:
      "Trusted home nursing and healthcare support for your family in Jaipur.",
    type: "website",
    locale: "en_IN",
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
