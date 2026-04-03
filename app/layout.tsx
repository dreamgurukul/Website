import Footer from "@/components/Footer";
import Loading from "@/components/Loading";
import Navbar from "@/components/Navbar";
import { defaultBasicInfo } from "@/data/data";
import AppProvider from "@/providers/AppProvider";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Dream Gurukul Coaching",
    description: `Join ${defaultBasicInfo.name} for expert-led coaching in JEE (Main & Advanced), NEET (UG), and Foundation courses. Transform your academic journey with proven results.`,
    keywords:
        "JEE coaching, NEET preparation, Best coaching institute, Competitive exams, Foundation courses, Dream Gurukul, Best coaching center in mughalsarai",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased`}
                suppressHydrationWarning
            >
                <AppProvider>
                    <Toaster position="top-center" reverseOrder={false} />
                    <Loading>
                        <Navbar />
                        {children}
                        <Footer />
                    </Loading>
                </AppProvider>
            </body>
        </html>
    );
}
