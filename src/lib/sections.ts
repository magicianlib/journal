import type { Item, Node, Root } from 'fumadocs-core/page-tree';
import { docsRoute } from './shared';

/** 文档分区清单: 目录名与根 meta.json 里侧边栏分隔符标签的对应关系 */
export const DOC_SECTIONS = [
  { folder: 'ffmpeg', label: 'FFmpeg 命令行' },
  { folder: 'system', label: '操作系统' },
  { folder: 'java', label: 'Java' },
] as const;

/** 找到分区第一篇文档的页面节点, 深度优先 */
export function findFirstPage(nodes: Node[]): Item | undefined {
  for (const node of nodes) {
    if (node.type === 'page') return node;
    if (node.type === 'folder') {
      const page = findFirstPage(node.children);
      if (page) return page;
    }
  }
  return undefined;
}

/**
 * 按分区裁剪页面树: 只保留该分区分隔符标签下的条目, 未知分区回退完整树。
 * 纯函数不依赖数据源模块, 文档外壳(客户端)与服务端首页入口共用。
 */
export function sectionPageTree(tree: Root, section: string | undefined): Root {
  const label = DOC_SECTIONS.find((entry) => entry.folder === section)?.label;
  if (!label) return tree;

  const children: Node[] = [];
  let inSection = false;
  for (const node of tree.children) {
    if (node.type === 'separator') {
      inSection = node.name === label;
      continue;
    }
    if (inSection) children.push(node);
  }

  if (children.length === 0) return tree;
  // 分区标识并入树的唯一编号: 跨分区切换时文档框架据它感知页面树已更换
  return { ...tree, $id: `${tree.$id}#${section}`, children };
}

/** 分区入口地址: 取树节点自带的编码形态, 与浏览器地址栏一致, 命中激活态判断 */
export function firstPageUrl(tree: Root, section: string): string {
  return findFirstPage(sectionPageTree(tree, section).children)?.url ?? docsRoute;
}
