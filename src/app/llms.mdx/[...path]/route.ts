import { docsLlms } from '@/lib/source';

export const dynamic = 'force-static';

export async function GET(_req: Request, { params }: RouteContext<'/llms.mdx/[...path]'>) {
  const { path } = await params;
  // 参数到达时已是解码形态, 直接拼接后交给 llms 服务
  return (await docsLlms.serve(`/${path.join('/')}`)) ?? new Response(null, { status: 404 });
}

export async function generateStaticParams() {
  const params: { path: string[] }[] = [];
  for (const file of await docsLlms.files()) {
    // `/llms.txt` and `/llms-full.txt` have their own routes
    if (!/^\/llms(-full)?\.txt$/.test(file)) {
      // 枚举保持编码形态, 与浏览器请求的地址一致; 静态导出的编码文件名
      // 由 scripts/decode-export-paths.mjs 统一还原为原始文件名
      params.push({ path: file.slice(1).split('/') });
    }
  }
  return params;
}
