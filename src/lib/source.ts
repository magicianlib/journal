import { llms, loader } from 'fumadocs-core/source';
import { docsRoute } from './shared';
import { defineDocs } from 'fumadocs-mdx/macro';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import type { Item, Node, Root } from 'fumadocs-core/page-tree';

const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: pageSchema,
  },
  meta: {
    schema: metaSchema,
  },
});

// See https://fumadocs.dev/docs/headless/source-api for more info
export const source = loader({
  baseUrl: docsRoute,
  source: docs.toFumadocsSource(),
  plugins: [],
});

export const docsLlms = llms(source, {
  renderPage: async (page) => `# ${page.data.title} (${page.url})

${await page.data.getText('processed')}`,
  // link to the files under `/llms.mdx`
  renderUrl: (item) => (/^\/.*\.(md|txt)$/.test(item.url) ? `/llms.mdx${item.url}` : item.url),
});

/** 文档分区清单: 目录名与根 meta.json 里侧边栏分隔符标签的对应关系 */
export const DOC_SECTIONS = [
  { folder: 'ffmpeg', label: 'FFmpeg 命令行' },
  { folder: 'system', label: '操作系统' },
] as const;

/** 找到分区第一篇文档的页面节点, 深度优先 */
function findFirstPage(nodes: Node[]): Item | undefined {
  for (const node of nodes) {
    if (node.type === 'page') return node;
    if (node.type === 'folder') {
      const page = findFirstPage(node.children);
      if (page) return page;
    }
  }
  return undefined;
}

/** 按分区裁剪页面树: 只保留该分区分隔符标签下的条目, 未知分区回退完整树 */
export function sectionPageTree(section: string | undefined): Root {
  const full = source.pageTree;
  const label = DOC_SECTIONS.find((entry) => entry.folder === section)?.label;
  if (!label) return full;

  const children: Node[] = [];
  let inSection = false;
  for (const node of full.children) {
    if (node.type === 'separator') {
      inSection = node.name === label;
      continue;
    }
    if (inSection) children.push(node);
  }

  return children.length > 0 ? { ...full, children } : full;
}

/** 分区入口地址: 取树节点自带的编码形态, 与浏览器地址栏一致, 命中激活态判断 */
export function firstPageUrl(section: string): string {
  return findFirstPage(sectionPageTree(section).children)?.url ?? docsRoute;
}
