import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "./provider";
import { Merriweather, Merriweather_Sans } from "next/font/google";


const displayFont = Merriweather({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-display",
});

const sansFont = Merriweather_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "FGC Ikot Ekpene '06 Network",
  description: "The official alumni community network.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${sansFont.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
