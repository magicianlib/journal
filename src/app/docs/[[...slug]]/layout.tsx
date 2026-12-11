import { sectionPageTree } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';

export default async function Layout({ children, params }: LayoutProps<'/docs/[[...slug]]'>) {
  const { slug } = await params;

  return (
    // 侧边栏只显示当前分区: 分区名取路径第一段, 静态导出下该段是 ASCII, 不受编码问题影响;
    // 跨分区跳转由 baseOptions 的 links 提供(桌面侧边栏顶部与移动端抽屉里都会显示)
    <DocsLayout tree={sectionPageTree(slug?.[0])} {...baseOptions()}>
      {children}
    </DocsLayout>
  );
}
