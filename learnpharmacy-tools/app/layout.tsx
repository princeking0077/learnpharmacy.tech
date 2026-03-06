import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
    title: {
        default: 'LearnPharmacy Tools — Free Pharmacy Research Tools',
        template: '%s | LearnPharmacy Tools',
    },
    description:
        'Free, no-account-required tools for pharmacy researchers: citation generator (Vancouver, APA, AMA), AI humanizer, and abstract simplifier.',
    metadataBase: new URL('https://learnpharmacy.tech'),
    openGraph: {
        siteName: 'LearnPharmacy Tools',
        locale: 'en_US',
        type: 'website',
    },
    robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" className={inter.variable}>
            <head>
                <link rel="icon" href="/favicon.ico" />
            </head>
            <body className="min-h-screen flex flex-col bg-gray-50 font-sans antialiased">
                <Navbar />
                <main className="flex-1">{children}</main>
                <Footer />
            </body>
        </html>
    );
}
