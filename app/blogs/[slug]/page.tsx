import Image from "next/image";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import blogs from "./../../../data/blogs.json";

async function BlogPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const blog = blogs.find(
        (blog) => blog.id === slug?.toString().toLowerCase(),
    );

    if (!blog) return notFound();

    return (
        <main className="min-h-screen bg-white">
            <div className="border-b border-slate-100 bg-slate-50 px-6 pt-32 pb-20">
                <div className="mx-auto max-w-4xl text-center">
                    <span className="orange-gradient-text text-sm font-black tracking-[0.2em] uppercase">
                        {blog.category}
                    </span>
                    <h1 className="mt-6 mb-8 text-4xl leading-[1.1] font-black text-slate-900 italic md:text-6xl">
                        {blog.title}
                    </h1>
                    <div className="flex items-center justify-center gap-6 font-medium text-slate-500">
                        <span className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-full bg-blue-100" />{" "}
                            {blog.author}
                        </span>
                        <span>•</span>
                        <span>{blog.date}</span>
                    </div>
                </div>
            </div>
            <div className="mx-auto max-w-6xl px-6 py-16">
                <div>
                    <div className="relative mb-12 h-150 w-full overflow-hidden rounded-4xl shadow-2xl">
                        <Image
                            src={blog.image}
                            alt={blog.title}
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="prose prose-slate lg:prose-xl prose-headings:italic prose-headings:font-black prose-a:text-primary-600 max-w-none">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                            {blog.content}
                        </ReactMarkdown>
                    </div>
                    {/* Promotion Banner at bottom */}
                    <div className="relative mt-16 overflow-hidden rounded-4xl bg-slate-900 p-10 text-white">
                        <h3 className="mb-4 text-3xl font-black italic">
                            Start Your Success Journey
                        </h3>
                        <p className="mb-8 text-lg text-slate-400">
                            {blog.cta}
                        </p>
                        <button className="rounded-xl bg-white px-10 py-4 font-black tracking-widest text-slate-900 uppercase transition-transform hover:scale-105">
                            Enroll in Mughalsarai Center
                        </button>
                    </div>
                </div>
            </div>
        </main>
    );
}

export default BlogPage;
