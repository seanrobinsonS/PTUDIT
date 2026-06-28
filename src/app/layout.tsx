import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ptudit.com"),
  title: {
    default: "PT Utama Damai Indah Timber (PT UDIT) | Indonesian Tropical Wood Exporter",
    template: "%s | PT UDIT – Indonesian Timber Exporter",
  },
  description:
    "PT Utama Damai Indah Timber (PT UDIT) — premium Indonesian tropical hardwood supplier and exporter from East Kalimantan, Borneo. Specializing in teak, merbau, meranti, and ironwood for international buyers.",
  keywords: [
    "Indonesian timber exporter",
    "tropical hardwood supplier",
    "teak wood Indonesia",
    "merbau wood export",
    "meranti wood supplier",
    "Borneo hardwood",
    "East Kalimantan timber",
    "SVLK certified wood",
    "wood trading company Indonesia",
    "PT UDIT",
    "Utama Damai Indah Timber",
  ],
  authors: [{ name: "PT Utama Damai Indah Timber" }],
  creator: "PT Utama Damai Indah Timber",
  publisher: "PT Utama Damai Indah Timber",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ptudit.com",
    siteName: "PT UDIT – Indonesian Timber",
    title: "PT Utama Damai Indah Timber | Premium Indonesian Tropical Hardwood",
    description:
      "Supplying premium tropical hardwoods from the forests of East Kalimantan, Borneo. SVLK-certified, internationally trusted.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "PT UDIT Timber" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "PT UDIT – Indonesian Tropical Hardwood Exporter",
    description:
      "Premium teak, merbau, meranti & ironwood from Borneo. Trusted supplier for international buyers.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
