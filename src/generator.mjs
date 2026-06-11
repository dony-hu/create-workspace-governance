import fs from 'fs-extra';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ejs from 'ejs';
import chalk from 'chalk';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TEMPLATES_DIR = path.join(__dirname, '..', 'templates');

export async function generate(config) {
  const { targetDir, force, roles } = config;

  console.log(chalk.blue(`\n📁 生成目标: ${targetDir}\n`));

  // 确保目标目录存在
  await fs.ensureDir(targetDir);

  // 检查是否已存在协作文件
  const agentsPath = path.join(targetDir, 'AGENTS.md');
  if (await fs.pathExists(agentsPath) && !force) {
    console.log(chalk.red('⚠️  目标目录已存在 AGENTS.md。使用 --force 覆盖。'));
    process.exit(1);
  }

  const templateContext = { ...config };
  const generated = [];

  // 1. 渲染顶层模板文件
  const topLevelTemplates = ['AGENTS.md.ejs'];
  for (const tpl of topLevelTemplates) {
    const tplPath = path.join(TEMPLATES_DIR, tpl);
    if (await fs.pathExists(tplPath)) {
      const content = await renderTemplate(tplPath, templateContext);
      const outFile = tpl.replace('.ejs', '');
      const outPath = path.join(targetDir, outFile);
      await fs.outputFile(outPath, content);
      generated.push(outFile);
    }
  }

  // 2. 渲染 work-context/ 模板
  const wcDir = path.join(TEMPLATES_DIR, 'work-context');
  if (await fs.pathExists(wcDir)) {
    const wcFiles = await fs.readdir(wcDir);
    for (const f of wcFiles) {
      const tplPath = path.join(wcDir, f);
      if (f.endsWith('.ejs')) {
        const content = await renderTemplate(tplPath, templateContext);
        const outFile = f.replace('.ejs', '');
        const outPath = path.join(targetDir, 'work-context', outFile);
        await fs.outputFile(outPath, content);
        generated.push(`work-context/${outFile}`);
      } else {
        // 直接复制
        const outPath = path.join(targetDir, 'work-context', f);
        await fs.copy(tplPath, outPath);
        generated.push(`work-context/${f}`);
      }
    }
  }

  // 3. 渲染 role-whiteboards/ 模板
  const rwDir = path.join(TEMPLATES_DIR, 'role-whiteboards');
  if (await fs.pathExists(rwDir)) {
    // README.md.ejs
    const readmeTpl = path.join(rwDir, 'README.md.ejs');
    if (await fs.pathExists(readmeTpl)) {
      const content = await renderTemplate(readmeTpl, templateContext);
      const outPath = path.join(targetDir, 'role-whiteboards', 'README.md');
      await fs.outputFile(outPath, content);
      generated.push('role-whiteboards/README.md');
    }

    // _template.md.ejs → 直接复制（不需要模板化）
    const templateMd = path.join(rwDir, '_template.md.ejs');
    if (await fs.pathExists(templateMd)) {
      const content = await renderTemplate(templateMd, templateContext);
      const outPath = path.join(targetDir, 'role-whiteboards', '_template.md');
      await fs.outputFile(outPath, content);
      generated.push('role-whiteboards/_template.md');
    }

    // 为每个选中角色生成白板文件
    const whiteboardTpl = path.join(rwDir, 'role-whiteboard.md.ejs');
    if (await fs.pathExists(whiteboardTpl)) {
      for (const role of roles) {
        const content = await renderTemplate(whiteboardTpl, { ...templateContext, currentRole: role });
        const outPath = path.join(targetDir, 'role-whiteboards', role.whiteboardFile);
        await fs.outputFile(outPath, content);
        generated.push(`role-whiteboards/${role.whiteboardFile}`);
      }
    }
  }

  // 4. 复制 scripts/
  const scriptsDir = path.join(TEMPLATES_DIR, 'scripts');
  if (await fs.pathExists(scriptsDir)) {
    const scriptFiles = await fs.readdir(scriptsDir);
    for (const f of scriptFiles) {
      const src = path.join(scriptsDir, f);
      const dest = path.join(targetDir, 'scripts', f);
      await fs.copy(src, dest);
      generated.push(`scripts/${f}`);
    }
  }

  // 5. role-routing.md
  const rrTpl = path.join(TEMPLATES_DIR, 'role-routing.md.ejs');
  if (await fs.pathExists(rrTpl)) {
    const content = await renderTemplate(rrTpl, templateContext);
    const outPath = path.join(targetDir, 'work-context', 'role-routing.md');
    await fs.outputFile(outPath, content);
    generated.push('work-context/role-routing.md');
  }

  // 输出报告
  console.log(chalk.green(`\n✅ 生成完成！共 ${generated.length} 个文件：\n`));
  for (const f of generated) {
    console.log(chalk.gray(`   ${f}`));
  }
  console.log(chalk.blue(`\n📖 下一步：阅读 AGENTS.md 了解协作规则\n`));
}

async function renderTemplate(templatePath, context) {
  const template = await fs.readFile(templatePath, 'utf-8');
  return ejs.render(template, context, { filename: templatePath });
}
