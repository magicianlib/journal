#!/usr/bin/env python3
"""为缺少标题的文档补充 frontmatter 标题。

Fumadocs 会把文件名首字母自动大写作为默认标题（ffmpeg 截取视频 -> Ffmpeg 截取视频），
与按文件名原样显示的旧行为不一致。本脚本给没有 title 的文档补上与文件名一致的标题，
保证侧边栏、页面标题、LLMs 输出都按原始文件名展示。

已有 title 的文件不动。用法: python3 scripts/add-default-titles.py <目录>
"""

import json
import re
import sys
from pathlib import Path

# YAML 里不能作为裸值开头的保留字符(如 @ 开头的注解类文档标题)
YAML_RESERVED_START = '@`'


def quote_if_reserved(title: str) -> str:
    """标题以 YAML 保留字符开头时用双引号包裹, 保证 frontmatter 可解析。"""
    if title and title[0] in YAML_RESERVED_START:
        return json.dumps(title, ensure_ascii=False)
    return title


def main() -> None:
    if len(sys.argv) != 2:
        print(__doc__)
        sys.exit(1)

    root = Path(sys.argv[1])
    changed = 0
    for path in sorted(root.rglob('*.mdx')):
        text = path.read_text(encoding='utf-8')

        # 已有 frontmatter 且包含 title, 不动
        if text.startswith('---'):
            match = re.match(r'^---\s*\n(.*?)\n---\s*\n', text, re.S)
            if match and re.search(r'^title:', match.group(1), re.M):
                continue

        title = quote_if_reserved(path.stem)
        new_text = f'---\ntitle: {title}\n---\n\n{text}'
        path.write_text(new_text, encoding='utf-8')
        print(f'{path}: title={title!r}')
        changed += 1

    print(f'共补充 {changed} 个标题')


if __name__ == '__main__':
    main()
