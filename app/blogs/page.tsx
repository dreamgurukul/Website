import Image from "next/image";
import Link from "next/link";
import blogs from "./../../data/blogs.json";

function Blogs() {
    return (
        <section className="bg-slate-50 px-6 py-24">
            <div className="mx-auto max-w-7xl">
                <header className="my-16 text-center">
                    <h1 className="mb-4 text-5xl font-black tracking-tighter text-slate-900 italic">
                        Knowledge{" "}
                        <span className="orange-gradient-text">Hub</span>
                    </h1>
                    <p className="mx-auto max-w-2xl text-lg text-slate-600">
                        Expert insights and strategies for IIT-JEE, NEET, and
                        Foundation excellence.
                    </p>
                </header>
                <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
                    {blogs.map((blog) => (
                        <Link
                            href={`/blogs/${blog.id}`}
                            key={blog.id}
                            className="group flex flex-col overflow-hidden rounded-4xl border border-slate-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
                        >
                            <div className="relative h-64 w-full overflow-hidden">
                                <Image
                                    src={blog.image}
                                    alt={blog.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute top-4 left-4">
                                    <span className="rounded-full bg-white/90 px-4 py-1 text-xs font-black tracking-widest text-slate-900 uppercase shadow-sm backdrop-blur-md">
                                        {blog.category}
                                    </span>
                                </div>
                            </div>
                            <div className="flex grow flex-col p-8">
                                <div className="mb-4 flex items-center gap-3 text-xs font-bold text-slate-400">
                                    <span>{blog.date}</span>
                                    <span className="h-1 w-1 rounded-full bg-slate-300" />
                                    <span>{blog.readTime}</span>
                                </div>
                                <h3 className="group-hover:text-primary-600 mb-4 text-2xl leading-tight font-black text-slate-800 transition-colors">
                                    {blog.title}
                                </h3>
                                <p className="mb-6 line-clamp-3 text-sm leading-relaxed text-slate-600">
                                    {blog.excerpt}
                                </p>

                                <div className="mt-auto flex items-center justify-between border-t border-slate-50 pt-6">
                                    <span className="orange-gradient-text text-sm font-black italic">
                                        Read Full Article
                                    </span>
                                    <svg
                                        className="group-hover:text-primary-600 h-5 w-5 text-slate-300 transition-all group-hover:translate-x-2"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="3"
                                            d="M17 8l4 4m0 0l-4 4m4-4H3"
                                        />
                                    </svg>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Blogs;
