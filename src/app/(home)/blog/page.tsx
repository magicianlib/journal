import Link from 'next/link';
import type { Metadata } from 'next';
import { blogSource } from '@/lib/source';

export const metadata: Metadata = {
  title: '博客',
  description: '历年写下的技术文章与小记。',
};

/** 列表页一次取全部文章, 按年份分组、组内新到旧 */
export default function BlogListPage() {
  const posts = blogSource
    .getPages()
    .sort((a, b) => b.data.date.localeCompare(a.data.date));

  const years = [...new Set(posts.map((post) => post.data.date.slice(0, 4)))];

  return (
    <main className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-5xl flex-1 px-6 pt-16 pb-24">
        <p className="text-sm font-medium text-fd-primary">Blog</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">博客</h1>
        <p className="mt-3 max-w-xl text-fd-muted-foreground">
          历年写下的技术文章：加密与密钥、性能与并发、网络代理、命令行工具等零散但值得记一笔的话题。
        </p>

        {years.map((year) => (
          <div key={year} className="mt-12">
            <h2 className="text-sm font-semibold text-fd-muted-foreground">{year}</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {posts
                .filter((post) => post.data.date.startsWith(year))
                .map((post) => (
                  <Link
                    key={post.url}
                    href={post.url}
                    className="group flex flex-col rounded-2xl border border-fd-border bg-fd-card p-6 transition-colors hover:border-fd-primary"
                  >
                    <h3 className="text-lg font-semibold transition-colors group-hover:text-fd-primary">
                      {post.data.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-fd-muted-foreground">
                      {post.data.description}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <time className="text-xs text-fd-muted-foreground" dateTime={post.data.date}>
                        {post.data.date.slice(0, 10)}
                      </time>
                      {post.data.tags?.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-fd-border px-2.5 py-0.5 text-xs text-fd-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
