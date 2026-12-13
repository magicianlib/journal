import Link from 'next/link';
import {
  ArrowRight,
  Coffee,
  Database,
  Languages,
  Monitor,
  PenLine,
  TerminalSquare,
  Wrench,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { NAV_SECTIONS } from '@/lib/sections';
import { blogSource, folderEntryUrl, sectionEntryUrl, source } from '@/lib/source';

/** 板块卡片的展示信息: 图标与一句概述; 导航没有二级目录的板块在此手工给出目录药丸 */
const SECTION_META: Record<
  string,
  { icon: LucideIcon; desc: string; pills?: { name: string; folder: string }[] }
> = {
  ffmpeg: {
    icon: TerminalSquare,
    desc: '流媒体领域瑞士军刀的实战笔记：容器、编解码器与常用命令的原理和用法。',
    pills: [
      { name: '快速开始', folder: 'ffmpeg/快速开始' },
      { name: '流媒体介绍', folder: 'ffmpeg/流媒体介绍' },
      { name: 'ffprobe 命令', folder: 'ffmpeg/ffprobe 命令' },
      { name: 'ffmpeg 进阶使用', folder: 'ffmpeg/ffmpeg 进阶使用' },
    ],
  },
  java: {
    icon: Coffee,
    desc: '从语言核心、Spring 源码到 Kafka 集群与连接器，Java 生态全链路的读书笔记。',
  },
  system: {
    icon: Monitor,
    desc: 'Linux 为主、Windows 与 Macos 为辅：Shell、文件系统、用户权限与网络配置的实战笔记。',
  },
  lang: {
    icon: Languages,
    desc: 'Python 与 Rust：多版本管理、虚拟环境，以及所有权、闭包等语言机制的理解笔记。',
  },
  database: {
    icon: Database,
    desc: '锁与事务、语法与表结构，外加 PostgreSQL 的实践排障，数据库的基础功课。',
    pills: [
      { name: '基础', folder: 'database/basics' },
      { name: 'PostgreSQL', folder: 'database/PostgreSQL' },
    ],
  },
  tools: {
    icon: Wrench,
    desc: 'Git 的日常操作与自救，HTTP 报文格式的边界，以及 Excel 的效率小技。',
  },
};

/** 板块卡片: 导航配置驱动, 二级药丸默认取导航的二级目录清单 */
const sectionCards = NAV_SECTIONS.map((section) => {
  const meta = SECTION_META[section.folder];
  return {
    key: section.folder,
    name: section.label,
    icon: meta.icon,
    desc: meta.desc,
    url: sectionEntryUrl(section.folder),
    pills:
      meta.pills ??
      section.children?.map((child) => ({ name: child.label, folder: child.folder })),
  };
});

/** 首页展示的最新文章数 */
const LATEST_POSTS = 4;
const latestPosts = blogSource
  .getPages()
  .sort((a, b) => b.data.date.localeCompare(a.data.date))
  .slice(0, LATEST_POSTS);

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      {/* 首屏：左侧文案与入口，右侧取自笔记的终端示例 */}
      <section className="mx-auto grid w-full max-w-5xl flex-1 items-center gap-12 px-6 pt-28 pb-16 md:grid-cols-[1.05fr_1fr] md:pt-20">
        <div>
          <h1 className="text-4xl leading-tight font-bold tracking-tight md:text-5xl">
            把踩过的坑，记成查得到的笔记
          </h1>
          <p className="mt-5 max-w-md text-lg text-fd-foreground/80">
            Journal，一本个人技术手记：FFmpeg、操作系统、Java
            生态、数据库、编程语言与工具，六个板块的实战笔记。
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={sectionCards[0].url}
              className="inline-flex items-center gap-2 rounded-lg bg-fd-primary px-5 py-2.5 font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
            >
              <TerminalSquare className="size-4" />
              阅读 FFmpeg 笔记
            </Link>
            <a
              href="#sections"
              className="rounded-lg border border-fd-border px-5 py-2.5 font-medium transition-colors hover:bg-fd-accent"
            >
              看看都有什么
            </a>
          </div>
          {/* 数量构建期从内容源计算, 新增笔记或文章重新构建即自动更新 */}
          <p className="mt-6 text-sm text-fd-muted-foreground">
            {source.getPages().length} 篇笔记 · {blogSource.getPages().length} 篇博客文章
          </p>
        </div>

        {/* 终端卡片：笔记里真实的一条命令，明暗主题下都保持终端本色 */}
        <figure className="overflow-hidden rounded-xl border border-fd-border shadow-2xl">
          <figcaption className="flex items-center gap-2 border-b border-zinc-800 bg-zinc-900 px-4 py-2.5">
            <span className="size-3 rounded-full bg-zinc-700" />
            <span className="size-3 rounded-full bg-zinc-700" />
            <span className="size-3 rounded-full bg-zinc-700" />
            <span className="ml-2 font-mono text-xs text-zinc-500">终端</span>
          </figcaption>
          <div className="overflow-x-auto bg-zinc-950 p-5 font-mono text-[13px] leading-7 text-zinc-300">
            <p>
              <span className="text-emerald-400">$</span> ffmpeg{' '}
              <span className="text-sky-300">-i</span> input.mp4{' '}
              <span className="text-sky-300">-i</span> cover.jpg \
            </p>
            <p className="pl-5">
              <span className="text-amber-300">-map</span> 0:v{' '}
              <span className="text-amber-300">-map</span> 0:a{' '}
              <span className="text-amber-300">-map</span> 1:v \
            </p>
            <p className="pl-5">
              <span className="text-amber-300">-c:v:1</span> mjpeg{' '}
              <span className="text-amber-300">-disposition:v:1</span> attached_pic \
            </p>
            <p className="pl-5">output.mp4</p>
            <p className="mt-1 text-zinc-600"># 音视频流直接拷贝，只有封面重新编码</p>
            <p>
              <span className="terminal-cursor mt-1 inline-block h-4 w-2 bg-zinc-400" />
            </p>
          </div>
        </figure>
      </section>

      {/* 板块入口：六个文档板块各一张卡，二级目录药丸直达 */}
      <section id="sections" className="mx-auto w-full max-w-5xl px-6 pb-20">
        <h2 className="text-xl font-semibold">笔记板块</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {sectionCards.map((card) => (
            <div
              key={card.key}
              className="rounded-2xl border border-fd-border bg-fd-card p-6 transition-colors hover:border-fd-primary"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="flex items-center gap-2 text-lg font-semibold">
                    <card.icon className="size-5 text-fd-primary" />
                    {card.name}
                  </h3>
                  <p className="mt-1.5 max-w-lg text-sm text-fd-muted-foreground">{card.desc}</p>
                </div>
                <Link
                  href={card.url}
                  className="group -m-2 inline-flex items-center gap-1.5 rounded-lg p-2 text-sm font-medium text-fd-primary"
                >
                  进入
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {card.pills?.map((pill) => (
                  <Link
                    key={pill.name}
                    href={folderEntryUrl(pill.folder)}
                    className="rounded-full border border-fd-border px-3 py-1 text-xs text-fd-muted-foreground transition-colors hover:border-fd-primary hover:text-fd-primary"
                  >
                    {pill.name}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 最新文章：博客最近的几篇，行式列表与上方卡片区分 */}
      <section className="mx-auto w-full max-w-5xl px-6 pb-24">
        <div className="flex items-baseline justify-between">
          <h2 className="flex items-center gap-2 text-xl font-semibold">
            <PenLine className="size-5 text-fd-primary" />
            最新文章
          </h2>
          <Link
            href="/blog"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-fd-primary"
          >
            全部文章
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
        <div className="mt-4 divide-y divide-fd-border rounded-2xl border border-fd-border">
          {latestPosts.map((post) => (
            <Link
              key={post.url}
              href={post.url}
              className="group flex items-center justify-between gap-4 px-6 py-4 transition-colors first:rounded-t-2xl last:rounded-b-2xl hover:bg-fd-accent"
            >
              <span className="flex min-w-0 items-baseline gap-4">
                <time
                  className="shrink-0 font-mono text-sm text-fd-muted-foreground"
                  dateTime={post.data.date}
                >
                  {post.data.date.slice(0, 10)}
                </time>
                <span className="truncate font-medium transition-colors group-hover:text-fd-primary">
                  {post.data.title}
                </span>
              </span>
              <ArrowRight
                className="size-4 shrink-0 text-fd-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-fd-primary"
              />
            </Link>
          ))}
        </div>
      </section>

      <footer className="mx-auto w-full max-w-5xl px-6 pb-10">
        <p className="flex flex-wrap items-center justify-center gap-x-1.5 border-t border-fd-border pt-6 text-sm text-fd-muted-foreground">
          <span>ituknown.org · Journal</span>
          <span aria-hidden="true">｜</span>
          <span>
            基于{' '}
            <a
              href="https://github.com/fuma-nama/fumadocs"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 transition-colors hover:text-fd-primary"
            >
              Fumadocs
            </a>{' '}
            构建
          </span>
        </p>
      </footer>
    </main>
  );
}
