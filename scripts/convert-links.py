#!/usr/bin/env python3
"""旧站文档链接转 Fumadocs 路由。

处理两类旧链接（保留锚点）：

1. 旧站绝对路由补 /docs 前缀：

    [配置文件](/system/linux/xxx) -> [配置文件](/docs/system/linux/xxx)

2. 文档间相对 .md 链接改为站内绝对地址：

    [passwd](./passwd 命令.md#锚点) -> [passwd](/docs/.../passwd 命令#锚点)

转换后逐条校验目标文档存在，防止笔误产生死链。
用法: python3 scripts/convert-links.py <目录>
"""

import os
import re
import sys
import urllib.parse
from pathlib import Path

# 旧站的分区路由前缀，转换后统一补 /docs
OLD_SECTION_PREFIXES = ('/system/', '/ffmpeg/', '/java/', '/database/', '/python/', '/rust/', '/tools/', '/blog/')

# Markdown 链接: [文本](目的地)
LINK_RE = re.compile(r'\[([^\]]*)\]\(([^)\s]+[^)]*)\)')


def to_url_path(path: Path) -> str:
    """文件系统路径转 URL 形态: 空格编码为 %20, 其余字符保持原样。"""
    return urllib.parse.quote(str(path), safe='/-._~()')


def resolve_relative(source: Path, dest: str, root: Path) -> tuple[str, str] | None:
    """解析相对 .md 链接, 返回 (新目的地, 目标文件路径); 无法解析返回 None。"""
    anchor = ''
    path_part = dest
    if '#' in dest:
        path_part, anchor = dest.split('#', 1)
        anchor = '#' + anchor
    if not path_part.endswith('.md'):
        return None

    # 解码后按文件系统规则解析, 目标落点是 .mdx 文件
    decoded = urllib.parse.unquote(path_part)
    target = Path(os.path.normpath(os.path.join(source.parent, decoded))).with_suffix('.mdx')
    if not target.exists():
        return None

    # 页面地址不带扩展名, 与 .mdx 文件路径区分开
    relative = target.with_suffix('').resolve().relative_to(root)
    return f'/docs/{to_url_path(relative)}{anchor}', str(target)


def convert_file(path: Path, root: Path) -> int:
    text = path.read_text(encoding='utf-8')
    changed = 0

    def repl(match: re.Match) -> str:
        nonlocal changed
        text_value, dest = match.group(1), match.group(2)
        new_dest = dest

        # 旧站绝对路由: 补 /docs 前缀
        if dest.startswith(OLD_SECTION_PREFIXES):
            new_dest = '/docs' + dest

        # 相对 .md 链接: 转站内绝对地址 (含无 ./ 前缀的同目录写法), 非文档目标原样保留
        elif not dest.startswith('/'):
            resolved = resolve_relative(path, dest, root)
            if resolved is not None:
                new_dest = resolved[0]

        if new_dest != dest:
            changed += 1
            return f'[{text_value}]({new_dest})'
        return match.group(0)

    new_text = LINK_RE.sub(repl, text)
    if changed:
        path.write_text(new_text, encoding='utf-8')
    return changed


def main() -> None:
    if len(sys.argv) != 2:
        print(__doc__)
        sys.exit(1)

    root = Path(sys.argv[1]).resolve()
    total = 0
    for path in sorted(root.rglob('*.mdx')):
        converted = convert_file(path, root)
        if converted:
            print(f'{path.relative_to(root)}: {converted} 处')
            total += converted
    print(f'共转换 {total} 处链接')


if __name__ == '__main__':
    main()
