import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/containers/landing/Navbar";

const poppins = Poppins({
  variable: "--font-popins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Personal Portfolio",
  description: "A personal portfolio website to showcase projects and skills.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} min-h-screen w-full antialiased`}>
        {children}
      </body>
    </html>
  );
}
