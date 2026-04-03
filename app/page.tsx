"use client";
import Achievers from "@/components/Achievers";
import ContactSection from "@/components/Contact";
import Faculty from "@/components/Faculty";
import FAQs from "@/components/Faq";
import Hero from "@/components/Hero";
import Mentorship from "@/components/Mentorship";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonial";
import { AnimatePresence, motion } from "framer-motion";

export default function App() {
    return (
        <div className="selection:bg-primary-100 antialiased">
            <main>
                <AnimatePresence mode="wait">
                    <motion.div
                        key="h"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <Hero />
                        <Process />
                        <Mentorship />
                        <Achievers />
                        <Faculty />
                        <Testimonials />
                        <FAQs />
                        <ContactSection />
                    </motion.div>
                </AnimatePresence>
            </main>
        </div>
    );
}
