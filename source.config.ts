import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';
import { remarkMdxMermaid } from 'fumadocs-core/mdx-plugins';
import rehypeMediaBaseUrl from './src/plugins/rehype-media-base-url';
import { defineConfig } from 'fumadocs-mdx/config';

// 图床域名 —— 换图床时只改这一行
const MEDIA_BASE_URL = 'https://media.ituknown.org';

export default defineConfig({
  mdxOptions: {
    // 旧文档里的语言标记（如 Prolog/none）Shiki 不认识，降级为纯文本，避免构建报错
    rehypeCodeOptions: {
      fallbackLanguage: 'plaintext',
    },
    // 远程图片不在构建期取尺寸：图床占位符域名解析不了，且旧文档图片本就不带尺寸
    remarkImageOptions: {
      external: false,
    },
    // 数学公式: 解析 $...$ / $$...$$ 语法
    // 图表: mermaid 代码块交给图表组件渲染, 不再走代码高亮
    remarkPlugins: [remarkMath, remarkMdxMermaid],
    // KaTeX 渲染必须放在语法高亮插件之前执行
    rehypePlugins: (v) => [
      rehypeKatex,
      // 图床占位符替换: https://@media/path.png -> https://media.ituknown.org/path.png
      [rehypeMediaBaseUrl, { token: 'https://@media', baseUrl: MEDIA_BASE_URL }],
      ...v,
    ],
  },
});
