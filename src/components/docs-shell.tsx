'use client';

import { useMemo } from 'react';
import { usePathname } from 'fumadocs-core/framework';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { sidebarPageTree, sidebarScope, type SidebarScope } from '@/lib/sections';
import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import type { Root } from 'fumadocs-core/page-tree';
import type { ReactNode } from 'react';

/**
 * 文档外壳: 侧边栏只显示当前聚焦目录(导航二级目录优先, 其次一级分区), 由路径推得;
 * 侧边栏顶部以类目路径(分区 / 二级目录)标示当前所在类目。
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
  const scope = useMemo(() => sidebarScope(pathname), [pathname]);
  const scopedTree = useMemo(() => sidebarPageTree(tree, scope), [tree, scope]);

  return (
    <DocsLayout tree={scopedTree} sidebar={{ banner: scope && <ScopeBanner scope={scope} /> }} {...options}>
      {children}
    </DocsLayout>
  );
}

/** 侧边栏顶部的类目路径标识: 分区名弱化、二级类目加重, 一级分区只显示分区名 */
function ScopeBanner({ scope }: { scope: SidebarScope }) {
  return (
    // 上方留白加大与搜索框分界, 负下边距抵消头部容器与树视口的留白, 让标识贴近所属条目
    <p className="-mb-3 mt-3 flex items-center gap-1.5 px-2 text-sm">
      {scope.child ? (
        <>
          <span className="text-fd-muted-foreground">{scope.section.label}</span>
          <span aria-hidden="true" className="text-fd-muted-foreground/50">
            /
          </span>
          <span className="font-medium">{scope.child.label}</span>
        </>
      ) : (
        <span className="font-medium">{scope.section.label}</span>
      )}
    </p>
  );
}
