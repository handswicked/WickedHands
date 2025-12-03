import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Toaster } from '@/components/ui/toaster';
import { MobileNav } from '@/components/layout/MobileNav';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Wicked Hands | Designer Portfolio',
  description: 'Creative portfolio of a passionate UI/UX and Graphic Designer.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={cn(
          'font-body antialiased bg-background text-foreground',
          'min-h-screen flex flex-col'
        )}
      >
        <div className="fixed inset-0 z-[-1]">
          <Image
            src="https://res.cloudinary.com/dgllf39gx/image/upload/v1764790187/developpement-conception-web-concept-codage-rendu-3d_572774-370__1_-removebg-preview_kushfz.png"
            alt="3D Web Development Concept"
            fill
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-white via-pink-100/50 to-background"></div>
        </div>
        <Header />
        <main className="flex-1">{children}</main>
        <MobileNav />
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
