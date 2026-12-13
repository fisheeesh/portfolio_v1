import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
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
  title: "Swam Yi Phyo | Full-Stack Developer",
  description:
    "Swam Yi Phyo is a full-stack software engineer who builds complete products, from system design and APIs to data pipelines, interfaces and deployment.",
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
