"use client";
import SectionTitle from "@/components/SectionTitle";
import { useAppContext } from "@/providers/AppProvider";
import { motion } from "framer-motion";
import Image from "next/image";

const About = () => {
    const { about } = useAppContext();
    return (
        <div className="min-h-screen bg-white px-6 pt-32 pb-24">
            <div className="mx-auto max-w-7xl">
                <div className="grid gap-16 lg:grid-cols-2">
                    {/* Content Section */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <SectionTitle
                            title={about.title}
                            sub={about.subtitle}
                        />
                        <div className="mt-8 space-y-10">
                            <p className="text-xl leading-relaxed font-medium text-slate-600">
                                {about.description}
                            </p>
                            <div className="space-y-8">
                                {about.points.map((item, i) => (
                                    <div key={i} className="group flex gap-6">
                                        <div className="bg-primary-50 text-primary-500 group-hover:bg-primary-500 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-xl font-black transition-all group-hover:text-white">
                                            {String(i + 1).padStart(2, "0")}
                                        </div>
                                        <div className="space-y-1 pt-1">
                                            <h4 className="text-primary-500 text-lg font-black tracking-tight uppercase">
                                                {item.head}
                                            </h4>
                                            <p className="text-sm leading-relaxed font-medium text-slate-500">
                                                {item.text}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                    <motion.div
                        className="h-fit lg:sticky lg:top-32"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <div className="relative">
                            <div className="border-primary-100/60 absolute -inset-4 rounded-[4rem] border-2 border-dashed" />
                            <Image
                                src={about.image}
                                className="relative z-10 aspect-4/5 w-full rounded-[3.5rem] object-cover shadow-2xl transition-transform duration-500 hover:rotate-1 lg:aspect-auto"
                                alt="Dream Gurukul Academy"
                                height={450}
                                width={450}
                            />
                            {/* Trust Badge */}
                            <div className="bg-primary-950 absolute -bottom-10 -left-6 z-20 rounded-[2.5rem] p-8 text-white shadow-2xl ring-4 ring-white lg:-left-10">
                                <p className="text-5xl leading-none font-black">
                                    {about.successRate}
                                </p>
                                <p className="text-primary-400 mt-2 text-[10px] font-bold tracking-[0.2em] uppercase">
                                    Success Rate
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default About;
