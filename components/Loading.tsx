"use client";
import { useAppContext } from "@/providers/AppProvider";
import { AnimatePresence, motion } from "framer-motion";
import { Zap } from "lucide-react";
import { createPortal } from "react-dom";

export default function Loading({ children }: { children?: React.ReactNode }) {
    const { loading } = useAppContext();

    if (typeof window === "undefined") return null;

    if (loading)
        return createPortal(
            <AnimatePresence>
                <motion.div
                    key="loader"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{
                        opacity: 0,
                        transition: { duration: 0.8, ease: "easeInOut" },
                    }}
                    className="bg-primary-50 fixed inset-0 z-9999 flex flex-col items-center justify-center text-white"
                >
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.3, 0.6, 0.3],
                        }}
                        transition={{ duration: 4, repeat: Infinity }}
                        className="bg-primary-500/10 absolute h-125 w-125 rounded-full blur-[120px]"
                    />
                    <div className="relative flex flex-col items-center">
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="bg-primary-500 shadow-primary-500/20 mb-12 flex h-16 w-16 items-center justify-center rounded-2xl"
                        >
                            <Zap
                                size={32}
                                fill="white"
                                className="text-white"
                            />
                        </motion.div>
                        <div className="text-center">
                            <motion.h2
                                initial={{
                                    opacity: 0,
                                    letterSpacing: "0.2em",
                                }}
                                animate={{
                                    opacity: 1,
                                    letterSpacing: "0.5em",
                                }}
                                transition={{ duration: 1.5 }}
                                className="text-primary-500 text-sm font-black uppercase sm:text-lg"
                            >
                                Initializing
                            </motion.h2>
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: "100%" }}
                                transition={{ duration: 2, ease: "easeInOut" }}
                                className="via-primary-500 mt-4 mb-2 h-px bg-linear-to-r from-transparent to-transparent"
                            />
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: [0, 1, 0] }}
                                transition={{
                                    delay: 0.5,
                                    duration: 3,
                                    repeat: Infinity,
                                }}
                                className="text-primary-400/80 text-[10px] font-bold tracking-[0.4em] uppercase"
                            >
                                Please hold a moment
                            </motion.p>
                        </div>
                        <div className="mt-12 flex gap-1">
                            {[0, 1, 2].map((i) => (
                                <motion.div
                                    key={i}
                                    animate={{
                                        backgroundColor: [
                                            "#404040",
                                            "#f96416",
                                            "#404040",
                                        ],
                                    }}
                                    transition={{
                                        duration: 1,
                                        repeat: Infinity,
                                        delay: i * 0.2,
                                    }}
                                    className="h-1 w-1 rounded-full"
                                />
                            ))}
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>,
            document.body,
        );

    return <>{children}</>;
}
