import { cn } from "@/lib/cn";

const SectionTitle = ({
    title,
    sub,
    classname,
}: {
    title: string;
    sub?: string;
    classname?: string;
}) => (
    <div className={cn("mb-12 text-center md:text-left", classname)}>
        <h2 className="mb-4 text-4xl font-black text-slate-900 md:text-5xl">
            {title}
        </h2>
        {sub && (
            <p className="text-primary-600 text-sm font-bold tracking-widest uppercase">
                {sub}
            </p>
        )}
    </div>
);

export default SectionTitle;
