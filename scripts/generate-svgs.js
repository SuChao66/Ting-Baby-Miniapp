// SVG 注册表生成器（方案 C：.svg 文件为唯一真相，本脚本产出渲染数据源）
// 加新图标：.svg 文件放进 src/assets/svgs/（任意层级子目录均可）→ 跑 npm run icons → import 使用
const fs = require("fs");
const path = require("path");

const dir = path.resolve(__dirname, "../src/assets/svgs");
const outFile = path.join(dir, "index.ts");

// 递归收集 .svg：将来图标多了可以分子目录组织（如 svgs/baby/、svgs/ui/）
const listSvgFiles = (d) =>
  fs
    .readdirSync(d, { withFileTypes: true })
    .flatMap((e) => {
      const full = path.join(d, e.name);
      if (e.isDirectory()) return listSvgFiles(full);
      return e.name.endsWith(".svg") ? [full] : [];
    })
    .sort();

const files = listSvgFiles(dir);

if (files.length === 0) {
  console.log("src/assets/svgs 下没有 .svg 文件，跳过生成");
  process.exit(0);
}

// footprint.svg → footprintSvg（camelCase + Svg 后缀）；同名文件在两个子目录里会冲突，直接报错
const toConstName = (f) =>
  path
    .basename(f, ".svg")
    .replace(/[-_](\w)/g, (_, c) => c.toUpperCase()) + "Svg";

const seen = new Map();
for (const f of files) {
  const name = toConstName(f);
  if (seen.has(name)) {
    console.error(`常量名冲突：${f} 与 ${seen.get(name)} 都生成 ${name}，改一下文件名`);
    process.exit(1);
  }
  seen.set(name, f);
}

const entries = files
  .map((f) => {
    // 剥注释 + 剥所有 fill（单色管线约定：颜色由 SvgIcon 组件 color prop 注入，源文件的 fill 仅作设计参考色）
    const content = fs
      .readFileSync(f, "utf8")
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/\s+fill="[^"]*"/gi, "")
      .replace(/\s+fill='[^']*'/gi, "")
      .trim();
    const rel = path.relative(dir, f).split(path.sep).join("/");
    return `/** 图标源：src/assets/svgs/${rel} */\nexport const ${toConstName(f)} = ${JSON.stringify(content)};`;
  })
  .join("\n\n");

const banner = `// ⚠️ 本文件由 npm run icons 自动生成，勿手改
// 图标真相在同目录 *.svg 源文件（含子目录）；改图形/加图标后跑 npm run icons 重新生成
// 渲染管线：SvgIcon 组件（src/components/SvgIcon）把字符串编码成 data URI 给小程序 Image

`;

fs.writeFileSync(outFile, banner + entries + "\n", "utf8");
console.log(`已生成 ${outFile}（${files.length} 个图标：${files.map((f) => path.relative(dir, f)).join(", ")}）`);
