import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { DOC_SECTIONS } from './sections';
import { sectionEntryUrl } from './source';
import { appName, gitConfig } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: appName,
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}

/** 首页顶栏的分区导航入口；文档布局不共用（侧边栏不放其他分区入口，切换分区回首页） */
export function homeOptions(): BaseLayoutProps {
  return {
    ...baseOptions(),
    links: DOC_SECTIONS.map((section) => ({
      text: section.label,
      url: sectionEntryUrl(section.folder),
      // 分区内任意页面都高亮所属入口
      active: 'nested-url' as const,
    })),
  };
}
