import { useAppContext } from "@/providers/AppProvider";
import { motion } from "framer-motion";
import Image from "next/image";
import SectionTitle from "./SectionTitle";

const Faculty = () => {
    const { faculties } = useAppContext();

    return (
        <section className="hidden px-6 py-24">
            <div className="mx-auto max-w-7xl">
                <SectionTitle title="Meet Our Experts" sub="Faculty Members" />
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {faculties.map((f, i) => (
                        <motion.div
                            whileHover={{ y: -5 }}
                            key={i}
                            className="space-y-2 rounded-3xl border border-slate-100 bg-white p-4 text-center shadow-sm"
                        >
                            <Image
                                src={f.image}
                                className="mb-4 h-64 w-full rounded-2xl object-cover"
                                alt={f.name}
                                height={256}
                                width={256}
                            />
                            <h4 className="text-lg font-black">{f.name}</h4>
                            <div className="bg-primary-100 text-primary-700 inline-block rounded-full px-3 py-1 text-sm font-black">
                                {f.subject} ({f.experience} Exp)
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Faculty;
