"use client";
import { AlertTriangle, Info } from "lucide-react";
import { createRoot } from "react-dom/client";

interface ConfirmOptions {
    title: string;
    message: string;
    type?: "danger" | "primary";
    confirmText?: string;
    cancelText?: string;
}

export const showConfirmModal = ({
    title,
    message,
    type = "primary",
    confirmText = "Confirm",
    cancelText = "Cancel",
}: ConfirmOptions): Promise<boolean> => {
    return new Promise((resolve) => {
        const container = document.createElement("div");
        container.id = "confirm-dialog-root";
        document.body.appendChild(container);
        const root = createRoot(container);

        document.body.style.overflow = "hidden";

        const cleanup = (result: boolean) => {
            document.body.style.overflow = "unset";
            root.unmount();
            if (document.body.contains(container)) {
                document.body.removeChild(container);
            }
            resolve(result);
        };

        const isDanger = type === "danger";

        root.render(
            <div className="fixed inset-0 z-9999 flex items-center justify-center p-4 backdrop-blur-md transition-all">
                <div
                    className="animate-in fade-in absolute inset-0 bg-slate-900/60 duration-300"
                    onClick={() => cleanup(false)}
                />
                <div className="animate-in zoom-in relative w-full max-w-md overflow-hidden rounded-[2.5rem] bg-white shadow-2xl duration-200">
                    <div className="p-8 text-center">
                        <div
                            className={`mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl ${
                                isDanger
                                    ? "bg-red-50 text-red-500"
                                    : "bg-primary-50 text-primary-500"
                            }`}
                        >
                            {isDanger ? (
                                <AlertTriangle size={40} />
                            ) : (
                                <Info size={40} />
                            )}
                        </div>

                        <h3 className="mb-2 text-2xl font-black tracking-tight text-slate-900">
                            {title}
                        </h3>
                        <p className="text-sm leading-relaxed font-medium text-slate-500">
                            {message}
                        </p>
                    </div>
                    <div className="flex gap-3 border-t border-slate-50 bg-slate-50/50 p-6">
                        <button
                            onClick={() => cleanup(false)}
                            className="flex-1 rounded-2xl bg-white px-6 py-4 text-sm font-black text-slate-500 shadow-sm transition-all hover:bg-slate-100 active:scale-95"
                        >
                            {cancelText}
                        </button>
                        <button
                            onClick={() => cleanup(true)}
                            className={`flex-1 rounded-2xl px-6 py-4 text-sm font-black text-white shadow-lg transition-all active:scale-95 ${
                                isDanger
                                    ? "bg-red-500 hover:bg-red-600"
                                    : "bg-primary-500 hover:bg-primary-600"
                            }`}
                        >
                            {confirmText}
                        </button>
                    </div>
                </div>
            </div>,
        );
    });
};
