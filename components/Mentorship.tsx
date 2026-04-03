import { useAppContext } from "@/providers/AppProvider";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import SectionTitle from "./SectionTitle";

function Mentorship() {
    const { mentorship } = useAppContext();

    return (
        <div className="overflow-hidden bg-slate-50 px-6 py-24">
            <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
                {/* Left Side: Animated Image */}
                <motion.div
                    initial={{ opacity: 0, x: -100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="relative"
                >
                    <div className="bg-primary-200/40 absolute -inset-4 rounded-[3.5rem] blur-2xl" />
                    <Image
                        src={mentorship.image}
                        className="relative h-112.5 w-full rounded-[3rem] border-4 border-white object-cover shadow-2xl"
                        alt="Mentorship"
                        height={450}
                        width={450}
                    />
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, x: 100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                >
                    <SectionTitle
                        title={mentorship.title}
                        sub={mentorship.subTitle}
                    />
                    <p className="mb-8 text-xl leading-relaxed text-slate-600">
                        {mentorship.description}
                    </p>
                    <Link
                        href="/about"
                        className="group text-primary-600 flex items-center gap-2 text-lg font-black transition-all"
                    >
                        <span className="relative">
                            Learn More
                            <span className="bg-primary-600 absolute -bottom-1 left-0 h-1 w-0 transition-all group-hover:w-full"></span>
                        </span>
                        <motion.span
                            animate={{ x: [0, 5, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                        >
                            <ArrowRight />
                        </motion.span>
                    </Link>
                </motion.div>
            </div>
        </div>
    );
}

export default Mentorship;
