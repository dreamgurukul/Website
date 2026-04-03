"use client";
import SectionTitle from "@/components/SectionTitle";
import { useAppContext } from "@/providers/AppProvider";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const Gallery = () => {
    const { gallery } = useAppContext();
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    useEffect(() => {
        if (previewUrl) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [previewUrl]);

    return (
        <div className="min-h-screen bg-slate-50/50 px-6 pt-32 pb-24">
            <div className="mx-auto max-w-7xl">
                <SectionTitle title="Our Gallery" sub="Campus Life" />
                <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3 xl:columns-4">
                    {gallery.images.map((url, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.05 }}
                            className="group hover:shadow-primary-500/10 overflow-hidden rounded-4xl bg-white p-2 shadow-sm transition-all hover:shadow-xl"
                        >
                            <Image
                                src={url}
                                alt={`Apex Academy Gallery ${index + 1}`}
                                className="w-full rounded-3xl object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                width={0}
                                height={0}
                                sizes="100vw"
                                style={{ width: "100%", height: "auto" }}
                                onClick={() => setPreviewUrl(url)}
                            />
                        </motion.div>
                    ))}
                </div>
                {gallery.images.length === 0 && (
                    <p className="py-20 text-center font-medium text-slate-400">
                        Photos coming soon...
                    </p>
                )}
            </div>
            {/* Full Screen Preview */}
            {previewUrl &&
                createPortal(
                    <div
                        className="animate-in fade-in fixed inset-0 z-100 flex items-center justify-center bg-black/90 backdrop-blur-xl duration-300"
                        onClick={() => setPreviewUrl(null)}
                    >
                        <button className="absolute top-10 right-10 z-110 text-white/70 transition-colors hover:text-white">
                            <X size={40} strokeWidth={1} />
                        </button>
                        <div className="relative h-[80vh] w-[90vw] md:w-[80vw]">
                            <Image
                                src={previewUrl}
                                fill
                                priority
                                className="object-contain"
                                alt="Preview"
                                width={0}
                                height={0}
                                sizes="100vw"
                                style={{ objectFit: "contain" }}
                            />
                        </div>
                    </div>,
                    document.body,
                )}
        </div>
    );
};

export default Gallery;
