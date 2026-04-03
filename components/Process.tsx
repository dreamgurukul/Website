import { useAppContext } from "@/providers/AppProvider";
import SectionTitle from "./SectionTitle";

const Process = () => {
    const { processes } = useAppContext();
    return (
        <section className="bg-white px-6 py-20">
            <div className="mx-auto max-w-7xl">
                <SectionTitle title="How We Work" sub="The Learning Roadmap" />
                <div className="grid gap-8 gap-y-16 md:grid-cols-4">
                    {processes.map((step, i) => (
                        <div key={i} className="group relative">
                            <div className="text-primary-100 group-hover:text-primary-200 absolute -top-8 -left-2 text-6xl font-black transition">
                                0{i + 1}
                            </div>
                            <div className="relative pt-8">
                                <h3 className="mb-2 text-xl font-black">
                                    {step.title}
                                </h3>
                                <p className="text-slate-500">{step.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Process;
