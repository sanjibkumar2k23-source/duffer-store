import type { Metadata } from "next";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import { CartProvider } from "@/context/CartContext"; // 👈 Ye add karo
import "./globals.css";

export const metadata: Metadata = {
  title: "DUFFER | Unfiltered Art",
  description: "Traditional ornaments and harem pants for the bold.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-white text-black">
        {/* Poore app ko CartProvider ke andar wrap kar do */}
        <CartProvider> 
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}