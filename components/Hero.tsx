import { useAppContext } from "@/providers/AppProvider";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Hero = () => {
    const { basicInfo, heroData } = useAppContext();
    return (
        <section className="relative flex min-h-[90vh] items-center overflow-hidden px-6 pt-16 pb-12 lg:pt-32 lg:pb-16">
            <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    {heroData.isAdmissionOpen && (
                        <span className="bg-primary-100 text-primary-700 mb-6 inline-block rounded-full px-4 py-1.5 text-xs font-black tracking-widest uppercase">
                            Admission Open {new Date().getFullYear()}
                        </span>
                    )}
                    <h1 className="mb-6 text-4xl leading-tight font-black text-slate-900 md:text-6xl">
                        {heroData?.heading}
                    </h1>
                    <p className="mb-8 max-w-lg text-lg text-slate-600">
                        {heroData?.subHeading}
                    </p>
                    <div className="flex flex-nowrap items-center gap-2 md:gap-4">
                        {/* Primary CTA */}
                        <Link
                            href="/contact"
                            className="bg-primary-600 hover:bg-primary-700 shadow-primary-100 flex flex-1 items-center justify-center gap-1 rounded-xl px-4 py-3 text-sm font-black whitespace-nowrap text-white shadow-lg transition md:flex-none md:gap-2 md:px-8 md:py-4 md:text-lg"
                        >
                            Get Started
                            <ArrowRight size={18} className="xs:block hidden" />
                        </Link>
                        <button
                            onClick={() =>
                                window.open(
                                    `https://wa.me/${basicInfo.whatsapp}`,
                                    "_blank",
                                )
                            }
                            className="border-success-500 text-success-600 hover:bg-success-50 flex flex-1 items-center justify-center gap-1 rounded-xl border-2 bg-white px-4 py-3 text-sm font-black whitespace-nowrap transition md:flex-none md:gap-2 md:px-8 md:py-4 md:text-lg"
                        >
                            <MessageCircle size={18} />
                            WhatsApp
                        </button>
                    </div>
                </motion.div>
                <HeroCarousel images={heroData.images} />
            </div>
        </section>
    );
};

export default Hero;

const HeroCarousel = ({ images }: { images: string[] }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="group relative hidden w-full max-w-2xl lg:block"
        >
            <Swiper
                modules={[Navigation, Autoplay, Pagination]}
                spaceBetween={20}
                slidesPerView={1}
                navigation
                pagination={{ clickable: true }}
                autoplay={{ delay: 5000 }}
                loop={true}
                className="custom-swiper overflow-hidden rounded-3xl border-12 border-white shadow-2xl"
            >
                {images.map((img, index) => (
                    <SwiperSlide key={index}>
                        <Image
                            src={img}
                            className="h-125 w-full object-contain"
                            alt={`Slide ${index}`}
                            width={800} // Set proper dimensions for optimization
                            height={500}
                            priority={index === 0}
                        />
                    </SwiperSlide>
                ))}
            </Swiper>
            <style jsx global>{`
                :root {
                    --swiper-theme-color: #000;
                    --swiper-navigation-size: 24px;
                }
                .custom-swiper .swiper-button-next,
                .custom-swiper .swiper-button-prev {
                    width: 50px;
                    height: 50px;
                    opacity: 0;
                }
                .group:hover .swiper-button-next,
                .group:hover .swiper-button-prev {
                    opacity: 1;
                }
                .custom-swiper .swiper-button-next:after,
                .custom-swiper .swiper-button-prev:after {
                    font-weight: bold;
                }
            `}</style>
        </motion.div>
    );
};
