import { llms, loader } from 'fumadocs-core/source';
import { firstPageOfFolder, firstPageUrl } from './sections';
import { docsRoute } from './shared';
import { defineDocs } from 'fumadocs-mdx/macro';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';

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

/** 分区入口地址(编码形态), 首页顶栏使用 */
export function sectionEntryUrl(section: string): string {
  return firstPageUrl(source.pageTree, section);
}

/** 二级目录入口地址(编码形态), 首页顶栏下拉使用 */
export function folderEntryUrl(folder: string): string {
  return firstPageOfFolder(source.pageTree, folder);
}
