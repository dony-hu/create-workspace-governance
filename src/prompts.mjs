import prompts from 'prompts';
import path from 'node:path';
import { PRESETS, getRolesForPreset } from './presets.mjs';

export async function runPrompts(cliArgs = {}) {
  const questions = [];

  if (!cliArgs.preset) {
    questions.push({
      type: 'select',
      name: 'preset',
      message: '选择角色预设',
      choices: Object.entries(PRESETS).map(([key, val]) => ({
        title: `${val.name}（${key}）— ${val.description}`,
        value: key,
      })),
      initial: 1,
    });
  }

  questions.push(
    {
      type: 'text',
      name: 'projectName',
      message: '项目名称',
      initial: path.basename(process.cwd()),
    },
    {
      type: 'confirm',
      name: 'enableCopyGate',
      message: '是否启用客户界面文案门禁？',
      initial: true,
    },
    {
      type: 'confirm',
      name: 'customNicknames',
      message: '是否自定义角色昵称？',
      initial: false,
    },
  );

  const response = await prompts(questions, {
    onCancel: () => {
      console.log('\n已取消。');
      process.exit(0);
    },
  });

  const preset = cliArgs.preset || response.preset;
  const roles = getRolesForPreset(preset);

  // 如果用户要自定义昵称，逐个询问
  if (response.customNicknames) {
    for (const role of roles) {
      const { nickname } = await prompts({
        type: 'text',
        name: 'nickname',
        message: `${role.role} 的昵称（留空跳过）`,
        initial: role.nickname || '',
      });
      if (nickname) role.nickname = nickname;
    }
  }

  const targetDir = cliArgs.dir || process.cwd();

  return {
    preset,
    projectName: response.projectName || path.basename(process.cwd()),
    enableCopyGate: response.enableCopyGate !== false,
    roles,
    targetDir: path.resolve(targetDir),
    force: cliArgs.force || false,
    hasRdManager: roles.some(r => r.role === '研发经理'),
    hasTestManager: roles.some(r => r.role === '测试经理'),
    hasArchitect: roles.some(r => r.role === '架构师'),
    hasPMO: roles.some(r => r.role === '项目助理'),
  };
}
