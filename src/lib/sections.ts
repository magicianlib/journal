import type { Folder, Item, Node, Root } from 'fumadocs-core/page-tree';
import { docsRoute } from './shared';

/** 顶栏导航里的二级目录入口 */
export interface NavChild {
    /** 相对内容根的目录路径, 用于在页面树中定位 */
    folder: string;
    label: string;
}

/** 分区配置: 顶栏导航、侧边栏聚焦与类目标识共用一份 */
export interface NavSection {
    /** 内容根下的分区目录名 */
    folder: string;
    /** 展示名: 顶栏入口与侧边栏类目标识使用 */
    label: string;
    /** 根 meta.json 里侧边栏分隔符的文本, 裁剪按它匹配; 与展示名相同时无需给出 */
    separator?: string;
    /** 二级类目: 有的分区顶栏渲染为下拉, 文档页侧边栏聚焦到二级 */
    children?: readonly NavChild[];
}

export const NAV_SECTIONS: readonly NavSection[] = [
    {
        folder: 'ffmpeg',
        label: 'FFmpeg',
        separator: 'FFmpeg 命令行'
    },
    {
        folder: 'system',
        label: '操作系统',
        children: [
            { folder: 'system/linux', label: 'Linux' },
            { folder: 'system/macos', label: 'Macos' },
            { folder: 'system/windows', label: 'Windows' },
        ],
    },
    {
        folder: 'java',
        label: 'Java',
        children: [
            { folder: 'java/core', label: 'Java 核心' },
            { folder: 'java/kafka', label: 'Kafka' },
            { folder: 'java/spring', label: 'Spring' },
        ],
    },
    {
        folder: 'lang',
        label: '编程语言',
        children: [
            { folder: 'lang/python', label: 'Python' },
            { folder: 'lang/rust', label: 'Rust' },
        ],
    },
    {
        folder: 'database',
        label: '数据库'
    },
    {
        folder: 'tools',
        label: '工具',
        children: [
            { folder: 'tools/git', label: 'Git' },
            { folder: 'tools/protocol', label: 'Protocol' },
            { folder: 'tools/excel', label: 'Excel' },
        ],
    },
];

/** 找到分区第一篇文档的页面节点, 深度优先 */
export function findFirstPage(nodes: Node[]): Item | undefined {
    for (const node of nodes) {
        if (node.type === 'page') return node;
        if (node.type === 'folder') {
            const page = findFirstPage(node.children);
            if (page) return page;
        }
    }
    return undefined;
}

/**
 * 按分区裁剪页面树: 只保留该分区分隔符标签下的条目, 未知分区回退完整树。
 * 纯函数不依赖数据源模块, 文档外壳(客户端)与服务端首页入口共用。
 */
export function sectionPageTree(tree: Root, section: string | undefined): Root {
    const entry = NAV_SECTIONS.find((item) => item.folder === section);
    if (!entry) return tree;
    const label = entry.separator ?? entry.label;

    const children: Node[] = [];
    let inSection = false;
    for (const node of tree.children) {
        if (node.type === 'separator') {
            inSection = node.name === label;
            continue;
        }
        if (inSection) children.push(node);
    }

    if (children.length === 0) return tree;
    // 分区标识并入树的唯一编号: 跨分区切换时文档框架据它感知页面树已更换
    return { ...tree, $id: `${tree.$id}#${section}`, children };
}

/** 分区入口地址: 取树节点自带的编码形态, 与浏览器地址栏一致, 命中激活态判断 */
export function firstPageUrl(tree: Root, section: string): string {
    return findFirstPage(sectionPageTree(tree, section).children)?.url ?? docsRoute;
}

/** 按目录路径在页面树中定位文件夹节点 */
export function findFolder(nodes: Node[], folder: string): Folder | undefined {
    for (const node of nodes) {
        if (node.type !== 'folder') continue;
        if (node.$ref?.folder === folder) return node;
        const found = findFolder(node.children, folder);
        if (found) return found;
    }
    return undefined;
}

/** 二级目录入口地址: 优先目录自身的索引页, 否则取首篇文档, 地址保持编码形态 */
export function firstPageOfFolder(tree: Root, folder: string): string {
    const node = findFolder(tree.children, folder);
    return node?.index?.url ?? findFirstPage(node?.children ?? [])?.url ?? docsRoute;
}

/** 文档页侧边栏的聚焦信息: 所在分区与二级目录 */
export interface SidebarScope {
    /** 聚焦目录的相对路径, 一级分区为目录名, 二级为 目录名/子目录名 */
    folder: string;
    /** 所在分区的导航配置(含展示名与二级目录清单) */
    section: NavSection;
    /** 命中的二级目录配置; 聚焦一级分区时缺省 */
    child?: NavChild;
}

/**
 * 文档页侧边栏的聚焦目录: 路径命中导航二级目录时聚焦到二级(如进入 Linux 笔记时
 * 侧边栏只列 Linux 的条目, 不再混入同分区其他类目), 否则聚焦到一级分区。
 */
export function sidebarScope(pathname: string | undefined): SidebarScope | undefined {
    const match = pathname?.match(/^\/docs\/([^/]+)(?:\/([^/]+))?/);
    if (!match) return undefined;
    const [folder, child] = match.slice(1);
    const section = NAV_SECTIONS.find((entry) => entry.folder === folder);
    if (!section) return undefined;
    const hit = child ? section.children?.find((entry) => entry.folder === `${folder}/${child}`) : undefined;
    return { folder: hit?.folder ?? folder, section, child: hit };
}

/**
 * 侧边栏页面树: 聚焦二级目录时按目录路径裁剪(树里目录节点真实存在);
 * 聚焦一级分区时沿用分隔符标签裁剪(根 meta 的展开语法会把一级目录摊平进根层,
 * 树里没有对应的目录节点)。未知取值回退完整树。
 */
export function sidebarPageTree(tree: Root, scope: SidebarScope | undefined): Root {
    if (!scope) return tree;
    if (scope.child) {
        const node = findFolder(tree.children, scope.child.folder);
        if (node && node.children.length > 0) {
            return { ...tree, $id: `${tree.$id}#${scope.child.folder}`, children: node.children };
        }
        return tree;
    }
    return sectionPageTree(tree, scope.folder);
}
