"use client";
import { useAppContext } from "@/providers/AppProvider";
import { motion } from "framer-motion";
import Image from "next/image";
import SectionTitle from "./SectionTitle";

const Achievers = () => {
    const { achievers } = useAppContext();

    return (
        <section className="bg-slate-50 px-6 py-24">
            <div className="mx-auto max-w-7xl">
                <SectionTitle
                    title="Wall of Fame"
                    sub="Our Top Achievers"
                    classname="mb-8"
                />
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {achievers.map((a, i) => (
                        <motion.div
                            whileHover={{ y: -5 }}
                            key={i}
                            className="rounded-3xl border border-slate-100 bg-white p-4 text-center shadow-sm"
                        >
                            <Image
                                src={a.image}
                                className="mb-4 h-64 w-full rounded-2xl object-cover"
                                alt={a.name}
                                height={256}
                                width={256}
                            />
                            <h4 className="mb-1 text-xl font-bold">{a.name}</h4>
                            <div className="bg-primary-100 text-primary-700 mb-2 inline-block rounded-full px-3 py-1 text-sm font-black whitespace-pre-wrap">
                                {a.rank}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Achievers;
