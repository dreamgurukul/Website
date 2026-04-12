"use client";
import { useAppContext } from "@/providers/AppProvider";
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

function Footer() {
    const pathname = usePathname();
    const { basicInfo } = useAppContext();
    if (pathname.includes("/admin")) return null;

    return (
        <footer className="bg-slate-900 px-6 py-10 text-white">
            <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">
                <div>
                    <Link
                        className="flex cursor-pointer items-center gap-2"
                        href="/"
                    >
                        <div className="flex h-18 w-50 justify-center rounded-xl bg-white p-2">
                            <Image
                                src={basicInfo.logo}
                                alt={basicInfo.name}
                                width={120}
                                height={48}
                                className="w-full rounded-xl object-contain object-center"
                            />
                        </div>
                    </Link>
                    <p className="pt-4 text-slate-400">{basicInfo.slogan}</p>
                </div>
                <div>
                    <h4 className="text-primary-500 mb-6 font-bold tracking-widest uppercase">
                        Quick Links
                    </h4>
                    <div className="flex flex-col gap-3">
                        {[
                            { name: "Home", id: "" },
                            { name: "About Us", id: "about" },
                            { name: "Courses", id: "courses" },
                            { name: "Gallery", id: "gallery" },
                            { name: "Blogs", id: "blogs" },
                            { name: "Contact", id: "contact" },
                        ].map((n) => (
                            <Link
                                key={n.id}
                                href={`#${n.id}`}
                                className="text-left text-slate-400 hover:text-white"
                            >
                                {n.name}
                            </Link>
                        ))}
                    </div>
                </div>
                <div>
                    <h4 className="text-primary-500 mb-6 font-bold tracking-widest uppercase">
                        Follow Us On
                    </h4>
                    <div className="flex gap-4">
                        {basicInfo.socialMedia.instagram && (
                            <Link href={basicInfo.socialMedia.instagram}>
                                <Instagram />
                            </Link>
                        )}
                        {basicInfo.socialMedia.facebook && (
                            <Link href={basicInfo.socialMedia.facebook}>
                                <Facebook />
                            </Link>
                        )}
                        {basicInfo.socialMedia.twitter && (
                            <Link href={basicInfo.socialMedia.twitter}>
                                <Twitter />
                            </Link>
                        )}
                        {basicInfo.socialMedia.linkedin && (
                            <Link href={basicInfo.socialMedia.linkedin}>
                                <Linkedin />
                            </Link>
                        )}
                        {basicInfo.socialMedia.youtube && (
                            <Link href={basicInfo.socialMedia.youtube}>
                                <Youtube />
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </footer>
    );
}
export default Footer;
