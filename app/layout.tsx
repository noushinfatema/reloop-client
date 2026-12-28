import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Toaster from "@/components/Toast";
import AiAssistant from "@/components/AiAssistant";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-display", weight: ["500", "600", "700", "800"] });

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={cn("antialiased", inter.variable, fraunces.variable, "font-sans")}>
      <body className="bg-[#F3ECE4] text-[#2B211C]">
        <Navbar />
        <main className="min-h-[60vh]">{children}</main>
        <Footer />
        <AiAssistant />
        <Toaster />
      </body>
    </html>
  );
}
