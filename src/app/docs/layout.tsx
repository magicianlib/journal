import { source } from '@/lib/source';
import { baseOptions } from '@/lib/layout.shared';
import { DocsShell } from '@/components/docs-shell';

export default function Layout({ children }: LayoutProps<'/docs'>) {
  return (
    <DocsShell tree={source.pageTree} options={baseOptions()}>
      {children}
    </DocsShell>
  );
}
