"use client";
import ContactSection from "@/components/Contact";
import Gallery from "@/components/Gallery";
import { motion } from "framer-motion";

function GalleryPage() {
    return (
        <motion.div
            key="g"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <Gallery />
            <ContactSection />
        </motion.div>
    );
}
export default GalleryPage;
