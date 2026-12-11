'use client';

import { useMemo } from 'react';
import { usePathname } from 'fumadocs-core/framework';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { sectionPageTree } from '@/lib/sections';
import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import type { Root } from 'fumadocs-core/page-tree';
import type { ReactNode } from 'react';

/**
 * 文档外壳: 侧边栏只显示当前分区, 分区名取路径首段。
 * 布局放在静态路由段且裁剪在客户端进行, 文档间跳转时外壳保持挂载,
 * 侧边栏的手动展开状态得以保留; 若放进动态参数段, 框架会在参数变化时重建整棵子树。
 */
export function DocsShell({
  tree,
  options,
  children,
}: {
  tree: Root;
  options: BaseLayoutProps;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const section = pathname?.match(/^\/docs\/([^/]+)/)?.[1];
  const sectionedTree = useMemo(() => sectionPageTree(tree, section), [tree, section]);

  return (
    <DocsLayout tree={sectionedTree} {...options}>
      {children}
    </DocsLayout>
  );
}
