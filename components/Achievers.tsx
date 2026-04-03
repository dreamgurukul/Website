"use client";
import { useAppContext } from "@/providers/AppProvider";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import SectionTitle from "./SectionTitle";

const Achievers = () => {
    const { achievers } = useAppContext();
    const [selectedBatch, setSelectedBatch] = useState("All");

    return (
        <section className="bg-slate-50 px-6 py-24">
            <div className="mx-auto max-w-7xl">
                <SectionTitle
                    title="Wall of Fame"
                    sub="Our Top Achievers"
                    classname="mb-8"
                />
                <div className="relative mb-8 inline-flex flex-wrap gap-2 rounded-full bg-slate-100 p-1">
                    {[
                        "All",
                        ...[
                            ...new Set(
                                achievers.map((a) => a.batch).filter(Boolean),
                            ),
                        ].sort((a, b) => {
                            const aYear = Number(a?.split("-")[0]) || 0;
                            const bYear = Number(b?.split("-")[0]) || 0;
                            return bYear - aYear;
                        }),
                    ].map((b) => {
                        const isActive = selectedBatch === b;
                        return (
                            <button
                                key={b}
                                onClick={() => setSelectedBatch(b!)}
                                className="relative z-10 rounded-full px-4 py-1.5 text-sm font-black"
                            >
                                {isActive && (
                                    <motion.span
                                        layoutId="batch-indicator"
                                        className="bg-primary-500 absolute inset-0 rounded-full"
                                        transition={{
                                            type: "spring",
                                            stiffness: 400,
                                            damping: 30,
                                        }}
                                    />
                                )}

                                <span
                                    className={`relative ${
                                        isActive
                                            ? "text-white"
                                            : "text-slate-500"
                                    }`}
                                >
                                    {b}
                                </span>
                            </button>
                        );
                    })}
                </div>
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {achievers
                        .filter(
                            (a) =>
                                a.batch === selectedBatch ||
                                selectedBatch === "All",
                        )
                        .map((a, i) => (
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
                                <h4 className="mb-1 text-xl font-bold">
                                    {a.name}
                                </h4>
                                <div className="bg-primary-100 text-primary-700 mb-2 inline-block rounded-full px-3 py-1 text-sm font-black">
                                    {a.rank}
                                </div>
                                <p className="text-primary-700/70 text-[11px] font-semibold tracking-wide uppercase">
                                    {a.batch}
                                </p>
                            </motion.div>
                        ))}
                </div>
            </div>
        </section>
    );
};

export default Achievers;
