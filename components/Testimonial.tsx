import { useAppContext } from "@/providers/AppProvider";
import Image from "next/image";

const Testimonials = () => {
    const { testimonials } = useAppContext();
    const scrollItems = [...testimonials, ...testimonials, ...testimonials];

    return (
        <section className="overflow-hidden bg-slate-50 px-6 py-24">
            <div className="mx-auto max-w-7xl">
                <h2 className="mb-16 text-center text-5xl leading-tight font-black text-slate-800 italic">
                    &#34;What Our Students Say&#34;
                </h2>
                <div className="relative flex overflow-hidden mask-[linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]">
                    <div className="animate-infinite-scroll flex gap-8 py-4 select-none hover:[animation-play-state:paused] active:[animation-play-state:paused]">
                        {scrollItems.map((t, i) => (
                            <div
                                key={i}
                                className="flex w-112.5 min-w-112.5 flex-col justify-between rounded-3xl border border-slate-100 bg-white p-8 shadow-xl"
                            >
                                <div className="mb-6 flex items-center gap-4">
                                    <div className="relative h-16 w-16 shrink-0">
                                        <Image
                                            src={t.image}
                                            className="border-primary-600 rounded-full border-2 object-cover"
                                            alt={t.name}
                                            fill
                                        />
                                    </div>
                                    <div>
                                        <h4 className="text-xl leading-none font-bold text-slate-800">
                                            {t.name}
                                        </h4>
                                        <span className="text-primary-600 text-sm font-medium">
                                            Verified Student
                                        </span>
                                    </div>
                                </div>
                                <p className="grow text-lg leading-relaxed text-slate-600 italic">
                                    &#34;{t.text}&#34;
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
