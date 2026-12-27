import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Toaster from "@/components/Toast";
import AiAssistant from "@/components/AiAssistant";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });
const fontMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={cn("antialiased", fontMono.variable, "font-sans", geist.variable)}>
      <body className="bg-[#012A23] text-[#F9EFDB]">
        <Navbar />
        <main className="min-h-[60vh]">{children}</main>
        <Footer />
        <AiAssistant />
        <Toaster />
      </body>
    </html>
  );
}
