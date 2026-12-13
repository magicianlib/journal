import { rmSync } from 'node:fs';

// 构建缓存与静态导出产物, 清除后由下次 dev/build 全量重建
const TARGETS = ['.next', 'out'];

for (const dir of TARGETS) {
  rmSync(dir, { recursive: true, force: true });
  console.log(`已清除 ${dir}/`);
}
