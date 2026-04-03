import { ArrowLeft, FileQuestion, Home } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
    return (
        <div className="flex min-h-screen items-center justify-center p-6">
            <div className="border-primary-50 w-full max-w-md space-y-8 rounded-3xl border bg-white p-10 text-center shadow-sm">
                {/* Animated Icon Container */}
                <div className="bg-primary-50 relative mx-auto flex h-24 w-24 items-center justify-center rounded-full">
                    <FileQuestion
                        size={48}
                        className="text-primary-500 animate-pulse"
                    />
                    <div className="bg-primary-500 absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white text-[10px] font-bold text-white">
                        404
                    </div>
                </div>
                <div className="space-y-3">
                    <h1 className="text-3xl font-black tracking-tight text-slate-800">
                        Page Not Found
                    </h1>
                    <p className="text-sm leading-relaxed text-slate-500">
                        The section you are looking for doesn&#39;t exist or has
                        been moved. Check the URL or return to the dashboard.
                    </p>
                </div>
                <div className="flex flex-col gap-3">
                    <Link
                        href="/admin/basic-info"
                        className="bg-primary-500 hover:bg-primary-400 shadow-primary-200 flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 font-bold text-white shadow-lg transition-all"
                    >
                        <Home size={18} />
                        Go to Dashboard
                    </Link>
                    <Link
                        href="/"
                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-600 transition-all hover:bg-slate-50"
                    >
                        <ArrowLeft size={18} />
                        View Website
                    </Link>
                </div>
                <div className="pt-4">
                    <p className="text-[10px] font-medium tracking-widest text-slate-400 uppercase">
                        Apex Academy Management System
                    </p>
                </div>
            </div>
        </div>
    );
}
