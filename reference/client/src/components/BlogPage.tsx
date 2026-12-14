import { useMemo, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { BLOG_POSTS, type BlogPost, type Lang } from "@/src/data/site-data";
import { filterBlogPosts } from "@/src/lib/site-utils";

interface BlogPageProps {
  lang: Lang;
  onSelectPost: (post: BlogPost) => void;
}

export function BlogPage({ lang, onSelectPost }: BlogPageProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of BLOG_POSTS) {
      counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
    }
    return [
      { name: "All", count: BLOG_POSTS.length },
      ...[...counts.entries()].map(([name, count]) => ({ name, count })),
    ];
  }, []);

  const filtered = useMemo(
    () => filterBlogPosts(BLOG_POSTS, selectedCategory, query),
    [selectedCategory, query]
  );

  return (
    <div className="min-h-screen w-full bg-white text-[#111111] dark:bg-[#0E1015] dark:text-white">
      <section className="mx-auto w-full max-w-[1040px] px-5 pt-32 pb-24 sm:px-10">
        <p className="text-[13px] font-semibold tracking-[0.08em] text-[#2573E2] uppercase dark:text-[#60A5FA]">
          {lang === "ja" ? "記事・ノート" : "Writing"}
        </p>
        <h1 className="mt-2 text-[clamp(2.4rem,5.5vw,4rem)] leading-[1.04] font-semibold tracking-[-0.035em]">
          {lang === "ja" ? "ブログ" : "Blog"}
        </h1>
        <p className="mt-3 max-w-[580px] text-[16.5px] leading-relaxed text-[#525252] dark:text-slate-400">
          {lang === "ja"
            ? "DevOps、クラウドインフラ、CI/CDパイプライン、フルスタック開発に関する技術ノート。"
            : "Notes on DevOps, cloud infrastructure, CI/CD pipelines, and full-stack engineering."}
        </p>

        {/* Search & Category Controls */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-[360px]">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#64748B]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              aria-label="Search blog articles"
              className="w-full rounded-xl border border-black/12 bg-white py-2.5 pr-4 pl-10 text-[14.5px] outline-none focus:border-[#2573E2] dark:border-white/12 dark:bg-[#141821]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.name}
                type="button"
                onClick={() => setSelectedCategory(cat.name)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                  selectedCategory === cat.name
                    ? "bg-[#111111] text-white dark:bg-[#2573E2]"
                    : "border border-black/10 text-[#374151] hover:border-[#2573E2] dark:border-white/12 dark:text-slate-300"
                }`}
              >
                {cat.name === "All" ? `All categories (${cat.count})` : `${cat.name} (${cat.count})`}
              </button>
            ))}
          </div>
        </div>

        {/* Articles List */}
        <div className="mt-10 divide-y divide-black/8 dark:divide-white/10">
          {filtered.length === 0 ? (
            <p className="py-12 text-center text-[15px] text-[#64748B]">
              No matching articles found. Try clearing your search or category filter.
            </p>
          ) : (
            filtered.map((post) => (
              <article key={post.id} className="py-8 first:pt-2">
                <div className="text-[13px] font-medium text-[#2573E2] dark:text-[#60A5FA]">
                  {post.category} · {post.date} · {post.readTime}
                </div>
                <button
                  type="button"
                  onClick={() => onSelectPost(post)}
                  className="group mt-2 block w-full cursor-pointer text-left"
                >
                  <h2 className="text-[22px] leading-snug font-semibold tracking-[-0.02em] transition-colors group-hover:text-[#2573E2] sm:text-[25px] dark:group-hover:text-[#60A5FA]">
                    {post.title}
                  </h2>
                  <p className="mt-2.5 max-w-[740px] text-[15.5px] leading-relaxed text-[#4B5563] dark:text-slate-300">
                    {post.excerpt}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#111111] group-hover:text-[#2573E2] dark:text-white dark:group-hover:text-[#60A5FA]">
                    <span>Read the post</span>
                    <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </button>
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
