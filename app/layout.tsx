import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import WaveBackground from '@/components/WaveBackground';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: 'Jaida Pixelora | Premium Digitizing & Vector Services',
  description: 'Fast, accurate, and professional embroidery digitizing and vector artwork conversion for global apparel brands.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased min-h-screen relative" suppressHydrationWarning>
        {/* absolute wave embedded in document at z-0; content sits above at z-10 */}
        <WaveBackground />
        {/* id used by WaveBackground to measure true content height */}
        <div id="page-content" className="relative" style={{ zIndex: 10 }}>
          {children}
        </div>
      </body>
    </html>
  );
}
