import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  output: 'export',
  reactStrictMode: true,
  images: {
    // 静态导出没有 /_next/image 优化服务, 图片直接用原始地址
    unoptimized: true,
  },
};

export default withMDX(config);
