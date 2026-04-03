"use client";
import { contactSchema } from "@/lib/validations";
import { useAppContext } from "@/providers/AppProvider";
import { IContact } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { motion } from "framer-motion";
import { Clock, Loader, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import SectionTitle from "./SectionTitle";

const ContactSection = () => {
    const { basicInfo, courses } = useAppContext();
    const contactCards = [
        {
            id: 1,
            title: "Call Us",
            value: `+${basicInfo.whatsapp}`,
            icon: <Phone className="text-primary-600 mb-4" />,
        },
        {
            id: 2,
            title: "Email",
            value: basicInfo.email,
            icon: <Mail className="text-primary-600 mb-4" />,
        },
        {
            id: 3,
            title: "Visit Us",
            value: basicInfo.address,
            icon: <MapPin className="text-primary-600 mb-4" />,
        },
        {
            id: 4,
            title: "Working Hours",
            value: basicInfo.workingHours,
            icon: <Clock className="text-primary-600 mb-4" />,
        },
    ];
    const {
        reset,
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<IContact>({
        resolver: zodResolver(contactSchema),
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const sendMail = async (contactDetails: IContact) => {
        setIsSubmitting(true);
        try {
            const res = await axios.post("/api/contact", contactDetails);
            const data = res.data;
            reset();
            toast.success(data.message);
        } catch {
            toast.error("Failed to send message. Please contact on whatsapp");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className="bg-white px-6 py-24">
            <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
                <div className="space-y-8">
                    <SectionTitle title="Get in Touch" sub="Contact" />
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        {contactCards.map((card, idx) => (
                            <motion.div
                                key={card.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                whileHover={{
                                    y: -5,
                                    borderColor: "var(--color-primary-500)",
                                }}
                                className="rounded-2xl border border-slate-100 bg-slate-50 p-6 shadow-sm transition-all duration-300"
                            >
                                {card.icon}
                                <p className="mb-1 text-xs font-black tracking-wider text-slate-900 uppercase">
                                    {card.title}
                                </p>
                                <p className="leading-relaxed font-medium text-slate-600">
                                    {card.value}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                    {basicInfo.mapUrl && (
                        <div className="h-80 w-full overflow-hidden rounded-4xl bg-slate-100">
                            <iframe
                                src={basicInfo.mapUrl}
                                width="100%"
                                height="100%"
                                frameBorder="0"
                            ></iframe>
                        </div>
                    )}
                </div>
                {/* Softened Form Background */}
                <div className="bg-primary-50 border-primary-100 mb-auto rounded-[3rem] border p-8 md:p-12">
                    <h3 className="mb-8 text-3xl font-black">
                        Send an Enquiry
                    </h3>
                    <form
                        className="space-y-4"
                        onSubmit={handleSubmit(sendMail)}
                    >
                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-1">
                                <input
                                    {...register("name")}
                                    placeholder="Full Name"
                                    className="focus:ring-primary-500 w-full rounded-xl border-0 bg-white p-4 ring-1 ring-slate-200 outline-none focus:ring-2"
                                />
                                {errors.name && (
                                    <p className="text-red-500">
                                        {errors.name.message}
                                    </p>
                                )}
                            </div>
                            <div className="space-y-1">
                                <input
                                    type="tel"
                                    {...register("phone")}
                                    placeholder="Mobile No  (Optional)"
                                    className="focus:ring-primary-500 w-full rounded-xl border-0 bg-white p-4 ring-1 ring-slate-200 outline-none focus:ring-2"
                                />
                                {errors.phone && (
                                    <p className="text-red-500">
                                        {errors.phone.message}
                                    </p>
                                )}
                            </div>
                        </div>
                        <div className="space-y-1">
                            <input
                                type="email"
                                {...register("email")}
                                placeholder="Email"
                                className="focus:ring-primary-500 w-full rounded-xl border-0 bg-white p-4 ring-1 ring-slate-200 outline-none focus:ring-2"
                            />
                            {errors.email && (
                                <p className="text-red-500">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>
                        <div className="space-y-1">
                            <select
                                {...register("course")}
                                className="focus:ring-primary-500 w-full rounded-xl border-0 bg-white p-4 ring-1 ring-slate-200 outline-none focus:ring-2"
                            >
                                <option value="">Select Your Course</option>
                                {courses.map((course) => (
                                    <option
                                        key={course._id}
                                        value={course.title}
                                    >
                                        {course.title}
                                    </option>
                                ))}
                                <option value="Others">Others</option>
                            </select>
                            {errors.course && (
                                <p className="text-red-500">
                                    {errors.course.message}
                                </p>
                            )}
                        </div>
                        <div className="space-y-1">
                            <textarea
                                {...register("message")}
                                placeholder="How can we help you?"
                                rows={4}
                                className="focus:ring-primary-500 w-full rounded-xl border-0 bg-white p-4 ring-1 ring-slate-200 outline-none focus:ring-2"
                            ></textarea>
                            {errors.message && (
                                <p className="text-red-500">
                                    {errors.message.message}
                                </p>
                            )}
                        </div>
                        <button
                            className="bg-primary-600 hover:bg-primary-700 shadow-primary-100 flex w-full items-center justify-center gap-4 rounded-2xl py-5 text-xl font-black text-white shadow-xl transition"
                            disabled={isSubmitting}
                        >
                            {isSubmitting && (
                                <Loader className="mr-2 size-7 animate-spin" />
                            )}
                            {isSubmitting ? "Sending..." : "Submit Application"}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
