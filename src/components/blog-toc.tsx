'use client';

import { TextAlignStart } from 'lucide-react';
import { TOCEmpty, TOCItem, TOCItems } from 'fumadocs-ui/components/toc/default';
import { TOCScrollArea, useTOCItems } from 'fumadocs-ui/components/toc';

/**
 * 博客文章页右侧目录。复用文档目录的滚动追踪与高亮构件,
 * 不走文档页的目录插槽(那套依赖文档布局上下文, 博客页没有侧边栏)。
 */
export function BlogToc() {
  const items = useTOCItems();

  return (
    <aside
      aria-label="目录"
      className="sticky top-24 hidden h-fit max-h-[calc(100vh-7rem)] w-64 shrink-0 flex-col pb-2 xl:flex"
    >
      <h3 className="inline-flex items-center gap-1.5 ps-px text-sm text-fd-muted-foreground">
        <TextAlignStart className="size-4" />
        本页导航
      </h3>
      <TOCScrollArea className="flex-1">
        <TOCItems>
          {items.length === 0 && <TOCEmpty />}
          {items.map((item) => (
            <TOCItem key={item.url} item={item} />
          ))}
        </TOCItems>
      </TOCScrollArea>
    </aside>
  );
}
