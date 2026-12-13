import type { BaseLayoutProps, LinkItemType } from 'fumadocs-ui/layouts/shared';
import { NAV_SECTIONS, type NavSection } from './sections';
import { folderEntryUrl, sectionEntryUrl } from './source';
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
    links: [...NAV_SECTIONS.map(toNavLink), blogNavLink],
  };
}

/** 博客入口: 独立于文档分区的文章列表 */
const blogNavLink: LinkItemType = {
  text: '博客',
  url: '/blog',
  active: 'nested-url',
};

/** 分区导航项: 有二级目录的分区渲染为下拉菜单, 点分区名进入分区内首篇文档 */
function toNavLink(section: NavSection): LinkItemType {
  const url = sectionEntryUrl(section.folder);
  if (!section.children?.length) {
    return {
      text: section.label,
      url,
      // 分区内任意页面都高亮所属入口
      active: 'nested-url',
    };
  }

  return {
    type: 'menu',
    text: section.label,
    url,
    items: section.children.map((child) => ({
      text: child.label,
      url: folderEntryUrl(child.folder),
      active: 'nested-url',
    })),
  };
}
