import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-serif",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "600", "800", "900"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Plot Weavers | Stories That Stay With You",
  description: "A living collection of books, essays, and imagined worlds where stories blur the line between reality and dream.",
  keywords: ["literary blog", "online storytelling platform", "contemporary fiction online", "short stories", "free essays"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body>
        <Navbar />
        {children}
        <footer className="section-padding" style={{ borderTop: '1px solid var(--border-color)', marginTop: 'var(--spacing-xl)' }}>
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <p className="logo" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>PLOT WEAVERS</p>
                <p style={{ color: 'var(--muted-color)', fontSize: '0.9rem', maxWidth: '300px' }}>Stories and dreams, shaped with intention. A space where imagination meets meaning.</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontWeight: 'bold', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '0.1em', marginBottom: '1rem' }}>Connect</p>
                <ul style={{ listStyle: 'none', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <li><a href="#">Instagram</a></li>
                  <li><a href="#">Twitter</a></li>
                  <li><a href="#">Newsletter</a></li>
                </ul>
              </div>
            </div>
            <div style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid #eee', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#999' }}>
              © 2026 Plot Weavers. All rights reserved.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
