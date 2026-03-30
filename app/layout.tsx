import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import ParticleBackground from "./components/ParticleBackground";
import "./globals.css";
import Footer from "./components/footer/footer";

// FIX: Relative path use kar raha hu taaki error na aaye
import Navbar from "./components/Navbar"; 

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Shrevia",
  description: "Transforming visions into reality with cutting-edge web solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={jakarta.className} style={{ margin: 0, position: 'relative' }}>
  {/* The Snow Component */}
  <ParticleBackground />

  {/* Your content wrapper - Needs a z-index higher than the snow */}
  <div style={{ position: 'relative', zIndex: 10 }}>
    <Navbar />
    {children}
    <Footer />
  </div>
</body>
    </html>
  );
}