"use client";
import { useAppContext } from "@/providers/AppProvider";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();
    const { basicInfo } = useAppContext();

    if (pathname.includes("/admin")) return null;

    return (
        <nav className="border-primary-100 fixed top-0 z-100 w-full border-b bg-white/90 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:h-20 md:px-0">
                <Link
                    className="flex cursor-pointer items-center gap-2"
                    href="/"
                >
                    <div className="flex h-12 w-32 justify-center sm:w-50">
                        <Image
                            src={basicInfo.logo}
                            alt={basicInfo.name}
                            width={120}
                            height={48}
                            className="w-full rounded-xl object-contain object-center"
                        />
                    </div>
                </Link>
                <div className="hidden gap-8 md:flex">
                    {[
                        { name: "Home", id: "" },
                        { name: "About Us", id: "about" },
                        { name: "Courses", id: "courses" },
                        { name: "Gallery", id: "gallery" },
                        { name: "Blogs", id: "blogs" },
                        { name: "Contact", id: "contact" },
                    ].map((nav) => (
                        <Link
                            key={nav.id}
                            href={`/${nav.id}`}
                            className={`text-sm font-bold tracking-wide uppercase transition-colors ${
                                pathname === `/${nav.id}`
                                    ? "text-primary-600"
                                    : "hover:text-primary-500 text-slate-600"
                            }`}
                        >
                            {nav.name}
                        </Link>
                    ))}
                </div>
                <Link
                    href="/contact"
                    className="bg-primary-600 hover:bg-primary-700 shadow-primary-100 hidden rounded-full px-6 py-2.5 font-bold text-white shadow-lg transition-all md:block"
                >
                    Enquire Now
                </Link>
                <button
                    className="text-primary-600 md:hidden"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>
            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -20, opacity: 0 }}
                        className="border-primary-100 absolute top-20 left-0 w-full border-b bg-white p-6 md:hidden"
                    >
                        <div className="flex flex-col gap-4">
                            {[
                                { name: "Home", id: "" },
                                { name: "About Us", id: "about" },
                                { name: "Courses", id: "courses" },
                                { name: "Gallery", id: "gallery" },
                                { name: "Blogs", id: "blogs" },
                                { name: "Contact", id: "contact" },
                            ].map((nav) => (
                                <Link
                                    key={nav.id}
                                    href={`/${nav.id}`}
                                    onClick={() => {
                                        setIsOpen(false);
                                    }}
                                    className="border-b border-slate-50 py-2 text-left font-bold"
                                >
                                    {nav.name}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
