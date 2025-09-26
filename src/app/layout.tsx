import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: 'TNPSC Prep Quiz',
  description: 'A friendly quiz application to prepare for the TNPSC exam.',
};

const TamilNaduEmblem = () => (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 200 280"
      className="fixed inset-0 w-full h-full object-contain z-[-1] opacity-[0.03]"
      >
      <g fill="none" stroke="currentColor" strokeWidth="2">
        {/* Base */}
        <path d="M20 260 H180" />
        <path d="M30 250 H170" />
        
        {/* Main Tower Structure */}
        <path d="M100 20 L50 250 H150 Z" />

        {/* Tiers */}
        <path d="M55 230 H145" />
        <path d="M60 210 H140" />
        <path d="M65 190 H135" />
        <path d="M70 170 H130" />
        <path d="M75 150 H125" />
        <path d="M80 130 H120" />
        <path d="M85 110 H115" />
        <path d="M90 90 H110" />
        <path d="M95 70 H105" />

        {/* Vertical lines */}
        <path d="M100 20 V250" />
        <path d="M75 150 V250" />
        <path d="M125 150 V250" />
        <path d="M60 210 V250" />
        <path d="M140 210 V250" />

        {/* Roof structure */}
        <path d="M100 20 L90 40 H110 Z" />
        <path d="M90 40 C95 30, 105 30, 110 40" />
        <path d="M85 60 H115" />
        <path d="M80 80 H120" />
        <path d="M75 100 H125" />
        <path d="M70 120 H130" />
      </g>
    </svg>
)

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased relative">
        <TamilNaduEmblem />
        <div className="relative z-10">
          {children}
        </div>
        <Toaster />
      </body>
    </html>
  );
}
