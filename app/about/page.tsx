"use client";
import About from "@/components/About";
import ContactSection from "@/components/Contact";
import Faculty from "@/components/Faculty";
import { motion } from "framer-motion";

function AboutPage() {
    return (
        <motion.div
            key="a"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <About />
            <Faculty />
            <ContactSection />
        </motion.div>
    );
}

export default AboutPage;
