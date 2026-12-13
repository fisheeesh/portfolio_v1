import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-poppins",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 2,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.syp.dev"),
  title: "Swam Yi Phyo",
  description:
    "A passionate full-stack developer focused on building SEO-friendly, responsive, and scalable web applications using React, Next.js, and Spring Boot. With a self-driven mindset and strong communication skills, he delivers clean, user-centered digital experiences.",
  icons: {
    icon: "/assets/favicon.ico",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.className} custom-scrollbar`}
        id="root"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
