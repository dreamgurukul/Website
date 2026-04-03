"use client";
import { authClient } from "@/lib/auth-client";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";
import toast from "react-hot-toast";

export default function LoginPage({
    searchParams,
}: {
    searchParams: Promise<{ error?: string }>;
}) {
    const handleLogin = async () => {
        await authClient.signIn.social({
            provider: "google",
            callbackURL: "/admin",
            errorCallbackURL: "/login",
        });
    };

    useEffect(() => {
        (async () => {
            const { error } = await searchParams;
            if (error === "UNAUTHORIZED") {
                toast.error("Only admin can access admin panel");
            }
        })();
    }, [searchParams]);

    return (
        <div className="bg-primary-50 flex min-h-screen items-center justify-center px-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="shadow-primary-500/10 w-full max-w-md rounded-[3rem] bg-white p-12 shadow-2xl"
            >
                <div className="mb-10 text-center">
                    <div className="bg-primary-500 shadow-primary-500/30 mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-4xl text-white shadow-lg">
                        <ShieldCheck size={40} />
                    </div>
                    <h1 className="text-primary-950 text-3xl font-black tracking-tight uppercase">
                        Admin Access
                    </h1>
                    <p className="mt-2 text-sm font-medium text-slate-500">
                        Login to access the admin dashboard
                    </p>
                </div>
                <button
                    onClick={handleLogin}
                    className="group bg-primary text-primary-500 border-primary-500 flex w-full cursor-pointer items-center justify-center gap-4 rounded-2xl border-2 px-6 py-4 text-lg font-bold transition-all active:scale-95"
                >
                    <Image
                        src="https://www.svgrepo.com/show/303108/google-icon-logo.svg"
                        className="h-6 w-6"
                        alt="Google"
                        width={24}
                        height={24}
                    />
                    Sign in with Google
                </button>
                <p className="mt-8 text-center text-[10px] font-black tracking-[0.2em] text-slate-300 uppercase">
                    Protected by Better Auth
                </p>
            </motion.div>
        </div>
    );
}
