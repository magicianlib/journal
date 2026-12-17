import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { DocsBody, DocsTitle } from 'fumadocs-ui/layouts/docs/page';
import { TOCProvider } from 'fumadocs-ui/components/toc';
import { BlogToc } from '@/components/blog-toc';
import { getMDXComponents } from '@/components/mdx';
import { decodeSlugParams } from '@/lib/shared';
import { blogSource } from '@/lib/source';

/** 博客文章页: 复用文档正文的排版组件, 右侧带目录, 无侧边栏 */
export default async function BlogPostPage(props: PageProps<'/blog/[slug]'>) {
  const params = await props.params;
  const page = blogSource.getPage(decodeSlugParams([params.slug]));
  if (!page) notFound();

  const { body: MDX, toc } = await page.data.load();

  return (
    <TOCProvider toc={toc}>
      <main className="mx-auto flex w-full max-w-6xl flex-1 justify-center gap-10 px-6 pt-14 pb-24">
        <article className="w-full min-w-0 max-w-3xl">
          <p className="text-sm font-medium text-fd-primary">Blog</p>
          <DocsTitle className="mt-2">{page.data.title}</DocsTitle>
          <div className="mt-4 flex flex-wrap items-center gap-2 border-b border-fd-border pb-6">
            <time className="text-sm text-fd-muted-foreground" dateTime={page.data.date}>
              {page.data.date.slice(0, 10)}
            </time>
            {page.data.tags?.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-fd-border px-2.5 py-0.5 text-xs text-fd-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
          <DocsBody className="mt-6">
            <MDX components={getMDXComponents()} />
          </DocsBody>
        </article>
        {/* 文章没有可导航的标题时, 右侧目录没有内容可展示, 直接不渲染, 让正文居中占满 */}
        {toc.length > 0 && <BlogToc />}
      </main>
    </TOCProvider>
  );
}

export function generateStaticParams() {
  // 集合是扁平目录, 每篇只有一段路径
  return blogSource
    .generateParams()
    .map((param) => ({ slug: param.slug.at(-1)! }));
}

export async function generateMetadata(props: PageProps<'/blog/[slug]'>): Promise<Metadata> {
  const params = await props.params;
  const page = blogSource.getPage(decodeSlugParams([params.slug]));
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
  };
}
