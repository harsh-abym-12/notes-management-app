import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AppShell } from "@/components/app-shell";
import Script from "next/script";
import "./globals.css";
// sdasd

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Notes",
    template: "%s | Notes",
  },
  description: "A simple space to capture and organize your notes.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <AppShell>{children}</AppShell>
        <Script
          src="https://cdn.digitalanumati.com/uat/v1/anumati-dpdp-consent-v1.js"
          strategy="afterInteractive"
          data-site-key="APP_notes-website_1798615804519"
          application-id="8fe31194-1671-442a-bff0-a62b53dba6f5"
        />
      </body>
    </html >
  );
}
