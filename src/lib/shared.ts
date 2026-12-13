import { createGetUrl } from 'fumadocs-core/source';

/**
 * 静态导出时，非 ASCII 的路由参数会多带一层百分号编码，
 * 查询页面前先还原一次，兼容开发模式（未编码）与静态导出（双重编码）两种形态。
 */
export function decodeSlugParams(slug: string[] | undefined): string[] | undefined {
    return slug?.map((segment) => {
        try {
            return decodeURIComponent(segment);
        } catch {
            return segment;
        }
    });
}

export const appName = 'Journal';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';

// fill this with your actual GitHub info, for example:
export const gitConfig = {
    user: 'magicianlib',
    repo: 'website',
    branch: 'main',
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
    const segments = [...page.slugs, 'image.png'];

    return { segments, url: getImageUrl(segments, page.locale) };
}
