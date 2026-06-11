import { getRolesForPreset } from './src/presets.mjs';
import { generate } from './src/generator.mjs';
import fs from 'fs-extra';

async function testPreset(preset, dir) {
  await fs.remove(dir);
  const roles = getRolesForPreset(preset);
  const config = {
    preset,
    projectName: 'test-project',
    enableCopyGate: true,
    roles,
    targetDir: dir,
    force: true,
    hasRdManager: roles.some(r => r.role === '研发经理'),
    hasTestManager: roles.some(r => r.role === '测试经理'),
    hasArchitect: roles.some(r => r.role === '架构师'),
    hasPMO: roles.some(r => r.role === '项目助理'),
  };
  await generate(config);
  console.log(`\n=== ${preset} preset generated in ${dir} ===\n`);
}

await testPreset('lite', '/tmp/test-governance-lite');
await testPreset('standard', '/tmp/test-governance-standard');
await testPreset('full', '/tmp/test-governance-full');
