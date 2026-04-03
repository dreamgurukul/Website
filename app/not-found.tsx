import { FileQuestion } from "lucide-react";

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
            </div>
        </div>
    );
}
