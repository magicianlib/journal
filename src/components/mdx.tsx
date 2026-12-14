import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import type { StaticImageData } from 'next/image';
import { Mermaid } from '@/components/mermaid';

/**
 * 文档图片直出原始地址。
 * 旧文档图片一律不带尺寸, Next 图片组件在开发模式下强制校验尺寸并抛错;
 * 本站是静态导出且已关闭图片优化, 换成原生 img 与线上行为一致。
 */
function DocsImage({ src, alt, width, height, ...rest }: React.ComponentProps<'img'>) {
  // 本地图片(构建期导入)的 src 是带尺寸信息的对象, 展开后透传
  const imported = typeof src === 'object' && src !== null ? (src as unknown as StaticImageData) : undefined;

  return (
    <img
      src={imported ? imported.src : src}
      alt={alt}
      width={width ?? imported?.width}
      height={height ?? imported?.height}
      loading="lazy"
      decoding="async"
      className="rounded-lg"
      {...rest}
    />
  );
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    img: DocsImage,
    Mermaid,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
