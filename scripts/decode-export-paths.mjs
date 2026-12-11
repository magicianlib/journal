import { readdirSync, renameSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

// 静态导出产物目录
const OUT_DIR = fileURLToPath(new URL('../out', import.meta.url));

// 文件名还原后不允许出现的字符: 路径分隔符与 Windows 保留字符
const INVALID_CHARS = /[/\\?*:<>"]/;

/**
 * 判断名字是否为百分号编码形态: 还原一次后与原名不同即视为编码形态。
 * 解码失败的(百分号后不是合法十六进制)按普通名字处理。
 */
function isEncodedName(name) {
  if (!name.includes('%')) return false;
  try {
    return decodeURIComponent(name) !== name;
  } catch {
    return false;
  }
}

/**
 * 后序遍历还原目录树: 先处理目录内部的文件与子目录, 最后还原目录自身。
 * 若先改父目录名, 内部条目的旧路径会全部失联, 因此必须自底向上。
 */
function decodeDirectoryNames(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const current = join(dir, entry.name);
    if (entry.isDirectory()) {
      decodeDirectoryNames(current);
    }
    if (!isEncodedName(entry.name)) continue;

    const decoded = decodeURIComponent(entry.name);
    if (INVALID_CHARS.test(decoded)) {
      console.warn(`跳过含保留字符的文件名: ${entry.name}`);
      continue;
    }

    try {
      renameSync(current, join(dirname(current), decoded));
    } catch (error) {
      console.warn(`跳过 ${entry.name}: ${error.message}`);
    }
  }
}

decodeDirectoryNames(OUT_DIR);
console.log('静态导出目录已还原为中文原始文件名, 与静态服务器的解码行为对齐');
