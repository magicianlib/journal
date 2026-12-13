import { source } from '@/lib/source';
import { notFound } from 'next/navigation';
import { generateOGImage } from 'fumadocs-ui/og';
import { appName, decodeSlugParams, docsRoute } from '@/lib/shared';

export const dynamic = 'force-static';

export async function GET(_req: Request, { params }: RouteContext<'/og/docs/[...slug]'>) {
  const { slug } = await params;
  const page = source.getPage(decodeSlugParams(slug.slice(0, -1)));
  if (!page) notFound();

  return generateOGImage({
    title: page.data.title,
    description: page.data.description,
    site: appName,
  });
}

export function generateStaticParams() {
  return source.getPages().map((page) => ({
    // 枚举用编码形态且剥离根路由前缀(注意去掉前导斜杠), 与浏览器请求地址一致
    slug: [...page.url.slice(docsRoute.length + 1).split('/'), 'image.png'],
  }));
}
