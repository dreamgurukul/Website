"use client";
import ContactSection from "@/components/Contact";
import { motion } from "framer-motion";

function ContactPage() {
    return (
        <motion.div
            key="c"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <div className="pt-20">
                <ContactSection />
            </div>
        </motion.div>
    );
}
export default ContactPage;
