import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import TopNav from "@/components/Layout/TopNav";
import Footer from "@/components/Layout/Footer";
import { CONST_COMPANY } from "@/config/company";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${CONST_COMPANY.branding.tagline} | ${CONST_COMPANY.company.brandName} Academy`,
  description: "Education",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <TopNav />
          <div className="min-h-54">{children}</div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
