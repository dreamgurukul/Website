"use client";
import ContactSection from "@/components/Contact";
import SectionTitle from "@/components/SectionTitle";
import { useAppContext } from "@/providers/AppProvider";
import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import Link from "next/link";

function CoursesPage() {
    const { courses } = useAppContext();
    return (
        <motion.div
            key="cr"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <div className="px-6 pt-32 pb-24">
                <div className="mx-auto max-w-7xl">
                    <SectionTitle title="Our Courses" sub="Programs" />
                    <div className="grid gap-8 md:grid-cols-2">
                        {courses.map((course) => (
                            <div
                                key={course._id}
                                className="group border-primary-100 bg-primary-50 hover:border-primary-500 hover:shadow-primary-500/10 relative flex flex-col justify-between rounded-[2.5rem] border-2 p-8 transition-all duration-300 hover:bg-white hover:shadow-2xl"
                            >
                                <div className="flex-1">
                                    <div className="mb-6">
                                        <h3 className="text-primary-950 group-hover:text-primary-600 text-3xl font-black transition-colors">
                                            {course.title}
                                        </h3>
                                        {course.target && (
                                            <span className="text-primary-500 ring-primary-100 mt-3 inline-block rounded-full bg-white px-3 py-1.5 text-[10px] font-black tracking-[0.2em] uppercase shadow-sm ring-1">
                                                Target: {course.target}
                                            </span>
                                        )}
                                    </div>
                                    <p className="mb-6 text-lg leading-relaxed font-medium text-slate-600 opacity-90">
                                        {course.description}
                                    </p>
                                    {course.subjects &&
                                        course.subjects.length > 0 && (
                                            <div className="mb-8 flex flex-wrap gap-2">
                                                {course.subjects.map(
                                                    (sub, i) => (
                                                        <span
                                                            key={i}
                                                            className="text-primary-700 border-primary-100/50 rounded-xl border bg-white px-3 py-2 text-xs font-bold shadow-sm"
                                                        >
                                                            {sub}
                                                        </span>
                                                    ),
                                                )}
                                            </div>
                                        )}
                                    {(course.fee || course.duration) && (
                                        <div className="border-primary-200/50 mb-6 grid grid-cols-2 gap-4 border-y py-6">
                                            {course.fee && (
                                                <div className="flex flex-col">
                                                    <span className="text-[10px] font-black tracking-tighter text-slate-400 uppercase">
                                                        Course Fee
                                                    </span>
                                                    <span className="text-primary-950 group-hover:text-primary-600 text-xl font-black">
                                                        {course.fee}
                                                    </span>
                                                </div>
                                            )}
                                            {course.duration && (
                                                <div
                                                    className={`flex flex-col ${course.fee ? "border-primary-200/50 border-l pl-4" : ""}`}
                                                >
                                                    <span className="text-[10px] font-black tracking-tighter text-slate-400 uppercase">
                                                        Duration
                                                    </span>
                                                    <span className="text-sm font-bold text-slate-700">
                                                        {course.duration}
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                    {course.batchTime && (
                                        <div className="group-hover:bg-primary-50 border-primary-100/30 mb-8 flex items-center gap-3 rounded-2xl border bg-white/60 p-4 text-xs font-bold text-slate-700 transition-colors">
                                            <div className="bg-primary-500 flex h-8 w-8 items-center justify-center rounded-lg text-white shadow-md">
                                                <Clock size={16} />
                                            </div>
                                            <div>
                                                <p className="text-primary-500 mb-1 text-[9px] leading-none font-black uppercase">
                                                    Schedule
                                                </p>
                                                <p>{course.batchTime}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <Link
                                    href="/contact"
                                    className="text-primary-600 shadow-primary-500/5 group-hover:bg-primary-600 group-hover:shadow-primary-500/30 flex items-center justify-center gap-3 rounded-3xl bg-white px-8 py-5 text-lg font-black shadow-xl transition-all group-hover:text-white active:scale-95"
                                >
                                    Enquire Now
                                    <ArrowRight
                                        size={22}
                                        className="transition-transform group-hover:translate-x-2"
                                    />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <ContactSection />
        </motion.div>
    );
}

export default CoursesPage;
