import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Propsoch — Buy Your Dream Home Confidently in Bangalore",
  description:
    "Propsoch is Bangalore's smartest real estate advisory. Get expert guidance, fair price insights, curated site visits, and end-to-end support.",
  keywords: [
    "buy home Bangalore",
    "real estate advisory Bangalore",
    "property consultant Bangalore",
    "fair price calculator",
    "Propsoch",
  ],
  openGraph: {
    title: "Propsoch — Buy Your Dream Home Confidently",
    description:
      "Bangalore's smartest real estate service. Expert advice, property reports & negotiations.",
    url: "https://www.propsoch.com",
    siteName: "Propsoch",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Propsoch — Buy Your Dream Home Confidently",
    description: "Bangalore's smartest real estate advisory for intelligent homebuyers.",
    creator: "@propsoch",
  },
  themeColor: "#FF6D33",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
