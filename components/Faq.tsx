import { defaultBasicInfo } from "@/data/data";
import { useAppContext } from "@/providers/AppProvider";
import { ChevronDown } from "lucide-react";

const FAQs = () => {
    const { faqs } = useAppContext();

    return (
        <section className="bg-slate-900 px-6 py-24 text-white">
            <div className="mx-auto max-w-3xl">
                <div className="mb-12 text-center">
                    <h2 className="mb-4 text-4xl font-black">
                        Common Questions
                    </h2>
                    <p className="text-slate-400">
                        Everything you need to know about{" "}
                        {defaultBasicInfo.name}
                    </p>
                </div>
                <div className="space-y-4">
                    {faqs.map((faq, i) => (
                        <details
                            key={i}
                            className="group cursor-pointer rounded-2xl bg-slate-800 p-6"
                        >
                            <summary className="flex list-none items-center justify-between text-lg font-bold">
                                {faq.question}
                                <ChevronDown className="transition group-open:rotate-180" />
                            </summary>
                            <p className="mt-4 leading-relaxed text-slate-400">
                                {faq.answer}
                            </p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQs;
