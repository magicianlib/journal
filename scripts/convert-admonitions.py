#!/usr/bin/env python3
"""Docusaurus 提示块语法转 Fumadocs Callout 组件。

扫描目录下所有 Markdown 文件，把 Docusaurus 的提示块：

    :::tip[小提示]
    内容
    :::

转换为 Fumadocs 的组件写法：

    <Callout type="idea" title="小提示">

    内容

    </Callout>

标题中的数学公式定界符（$FFmpeg$）会被去掉，因为组件的标题参数是纯文本。
用法: python3 scripts/convert-admonitions.py <目录>
"""

import re
import sys
from pathlib import Path

# 提示块类型到组件类型的映射
TYPE_MAP = {
    'tip': 'idea',
    'info': 'info',
    'note': 'info',
    'warning': 'warning',
    'warn': 'warning',
    'caution': 'warning',
    'danger': 'error',
    'success': 'success',
}

# 提示块起始行: :::type 或 :::type[标题]
ADMON_OPEN_RE = re.compile(r'^:::(\w+)(?:\[([^\]]*)\])?\s*$')


def clean_title(title: str) -> str:
    """标题里去掉数学公式定界符，如 $FFmpeg$ 主要应用场景 -> FFmpeg 主要应用场景。"""
    title = re.sub(r'\$([^$]*)\$', r'\1', title)
    return title.strip()


def strip_code_marks(title: str) -> str:
    """标题里的行内代码标记（反引号）去掉，组件标题参数是纯文本。"""
    return title.replace('`', '')


def convert_text(text: str) -> tuple[str, int]:
    """转换一篇文档的提示块，返回新文本和转换数量。"""
    lines = text.split('\n')
    out = []
    converted = 0
    i = 0

    while i < len(lines):
        line = lines[i]
        match = ADMON_OPEN_RE.match(line)

        # 不是提示块起始行，或类型不在映射表内，原样保留
        if not match or match.group(1) not in TYPE_MAP:
            out.append(line)
            i += 1
            continue

        admonition_type = match.group(1)
        title = match.group(2)

        # 向后找结束标记 :::
        end = i + 1
        while end < len(lines) and lines[end].strip() != ':::':
            end += 1

        # 没有结束标记，视为普通文本，原样保留
        if end >= len(lines):
            out.append(line)
            i += 1
            continue

        # 提示块正文，去掉首尾空行
        content = lines[i + 1:end]
        while content and not content[0].strip():
            content.pop(0)
        while content and not content[-1].strip():
            content.pop()

        component_type = TYPE_MAP[admonition_type]
        if title is not None:
            open_tag = f'<Callout type="{component_type}" title="{strip_code_marks(clean_title(title))}">'
        else:
            open_tag = f'<Callout type="{component_type}">'

        # 组件标签与正文之间必须留空行，否则正文不会被当作 Markdown 解析
        out.append(open_tag)
        out.append('')
        out.extend(content)
        out.append('')
        out.append('</Callout>')
        converted += 1
        i = end + 1

    return '\n'.join(out), converted


def main() -> None:
    if len(sys.argv) != 2:
        print(__doc__)
        sys.exit(1)

    root = Path(sys.argv[1])
    total = 0
    paths = sorted(root.rglob('*.md')) + sorted(root.rglob('*.mdx'))
    for path in paths:
        text = path.read_text(encoding='utf-8')
        new_text, converted = convert_text(text)
        if converted > 0:
            path.write_text(new_text, encoding='utf-8')
            print(f'{path}: {converted} 处')
            total += converted
    print(f'共转换 {total} 处提示块')


if __name__ == '__main__':
    main()
