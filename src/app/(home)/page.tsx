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

/** 已上线板块的文档入口 */
const DOCS_URL = {
  ffmpegIndex: '/docs/ffmpeg/快速开始/安装 ffmpeg',
  ffmpegCategories: [
    { name: '快速开始', href: '/docs/ffmpeg/快速开始/安装 ffmpeg' },
    { name: '流媒体介绍', href: '/docs/ffmpeg/流媒体介绍/视频文件工作的基本原理' },
    { name: 'ffprobe 命令', href: '/docs/ffmpeg/ffprobe 命令/ffprobe 查看媒体文件头信息' },
    { name: 'ffmpeg 进阶使用', href: '/docs/ffmpeg/ffmpeg 进阶使用/ffmpeg 的 map 参数' },
  ],
  systemIndex: '/docs/system/linux/VIM 文本编辑器/VIM 环境配置',
  systems: [
    { name: 'Linux', href: '/docs/system/linux/VIM 文本编辑器/VIM 环境配置' },
    { name: 'Windows', href: '/docs/system/windows/ISO 镜像文件下载及系统U盘制作' },
    { name: 'MacOS', href: '/docs/system/macos/在根目录创建文件' },
  ],
};

/** 待迁移板块，沿用旧站导航的分组 */
const upcoming = [
  { icon: Coffee, name: 'Java 生态', sub: 'Java · Spring · Kafka' },
  { icon: Database, name: '数据库', sub: 'Database' },
  { icon: Languages, name: '编程语言', sub: 'Python · Rust' },
  { icon: Wrench, name: '工具', sub: 'Git · Protocol · Excel' },
  { icon: PenLine, name: '博客', sub: '历年文章' },
];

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
            Journal，一本个人技术手记。FFmpeg 音视频处理与操作系统笔记已经就位，Java
            生态、数据库等板块将陆续从旧站迁入。
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={DOCS_URL.ffmpegIndex}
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
          <p className="mt-6 text-sm text-fd-muted-foreground">
            94 篇笔记，两大板块：FFmpeg 命令行与操作系统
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

      {/* 板块入口：上线的做成完整入口，未迁的用虚线占位 */}
      <section id="sections" className="mx-auto w-full max-w-5xl px-6 pb-24">
        <h2 className="text-xl font-semibold">现在就能读</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-fd-border bg-fd-card p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="flex items-center gap-2 text-lg font-semibold">
                  <TerminalSquare className="size-5 text-fd-primary" />
                  FFmpeg 命令行
                </h3>
                <p className="mt-1.5 max-w-lg text-sm text-fd-muted-foreground">
                  流媒体领域瑞士军刀的实战笔记：容器、编解码器与常用命令的原理和用法。
                </p>
              </div>
              <Link
                href={DOCS_URL.ffmpegIndex}
                className="group -m-2 inline-flex items-center gap-1.5 rounded-lg p-2 text-sm font-medium text-fd-primary"
              >
                进入
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {DOCS_URL.ffmpegCategories.map((category) => (
                <Link
                  key={category.name}
                  href={category.href}
                  className="rounded-full border border-fd-border px-3.5 py-1.5 text-sm text-fd-muted-foreground transition-colors hover:border-fd-primary hover:text-fd-primary"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-fd-border bg-fd-card p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="flex items-center gap-2 text-lg font-semibold">
                  <Monitor className="size-5 text-fd-primary" />
                  操作系统
                </h3>
                <p className="mt-1.5 max-w-lg text-sm text-fd-muted-foreground">
                  Linux 为主、Windows 与 MacOS 为辅：Shell、文件系统、用户权限与网络配置的实战笔记。
                </p>
              </div>
              <Link
                href={DOCS_URL.systemIndex}
                className="group -m-2 inline-flex items-center gap-1.5 rounded-lg p-2 text-sm font-medium text-fd-primary"
              >
                进入
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {DOCS_URL.systems.map((system) => (
                <Link
                  key={system.name}
                  href={system.href}
                  className="rounded-full border border-fd-border px-3.5 py-1.5 text-sm text-fd-muted-foreground transition-colors hover:border-fd-primary hover:text-fd-primary"
                >
                  {system.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <h2 className="mt-14 text-xl font-semibold text-fd-muted-foreground">即将迁入</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {upcoming.map((item) => (
            <div
              key={item.name}
              className="flex items-center gap-3 rounded-xl border border-dashed border-fd-border p-4"
            >
              <item.icon className="size-5 shrink-0 text-fd-muted-foreground" />
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-fd-muted-foreground">{item.sub}</p>
              </div>
            </div>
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
