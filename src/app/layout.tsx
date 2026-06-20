import type { Metadata } from "next";
import {  Poppins } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight:["300", "400", "500","600","700"]
});


export const metadata: Metadata = {
  title: "Shuvajit's portfolio",
  description: "Shuvajit's portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.className} antialiased bg-slate-950`}
    >
      <body className="min-h-full flex flex-col">
        <CustomCursor/>
        
        {children}</body>
    </html>
  );
}
