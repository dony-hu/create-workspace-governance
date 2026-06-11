// 完整角色定义库（full 预设包含全部）
const ALL_ROLES = [
  {
    role: '项目总控主对话',
    nickname: null,
    whiteboardFile: 'controller.md',
    loadingTier: 'core',
    responsibility: '承接用户总控意图，组织架构判断、角色编排、sub-agent 调度和跨角色节奏控制。',
    boundaries: '可统筹安排角色和 sub-agent；涉及研发实现必须走产品经理或测试经理门禁。',
    agentMapping: 'Leader',
    agentNote: '全局调度、角色编排',
  },
  {
    role: '产品经理',
    nickname: null,
    whiteboardFile: 'product-manager.md',
    loadingTier: 'core',
    responsibility: '需求拆解、产品口径、客户界面、设计交付、RFD 门禁和研发输入传递。',
    boundaries: '只有产品经理可以向研发经理传递研发需求、研发任务或需求变更。',
    agentMapping: 'Leader 决策',
    agentNote: '需求拆解、设计交付',
  },
  {
    role: '研发经理',
    nickname: null,
    whiteboardFile: 'rd-manager.md',
    loadingTier: 'core',
    responsibility: '研发接收、工程拆解、排期、实现质量、联调和研发交付。',
    boundaries: '只接受产品经理和测试经理两类输入；有权打回缺少业务目标、对象、状态、权限、异常和验收口径的输入。',
    agentMapping: 'Leader 调度',
    agentNote: '研发编排、任务分解',
  },
  {
    role: '架构师',
    nickname: null,
    whiteboardFile: 'architect.md',
    loadingTier: 'onDemand',
    responsibility: '系统边界、功能架构、数据架构、技术架构、部署架构、SSOT 和跨模块约束。',
    boundaries: '不直接给研发经理投递实现任务；需要实现时先形成架构输入并交产品经理拆解。',
    agentMapping: 'Research',
    agentNote: '架构分析、系统边界研究',
  },
  {
    role: '测试经理',
    nickname: null,
    whiteboardFile: 'test-manager.md',
    loadingTier: 'onDemand',
    responsibility: '质量策略、验收矩阵、E2E、缺陷、质量阻断和准出门禁。',
    boundaries: '可向研发经理提交 issue、缺陷或质量阻断项；不能提交普通研发需求。',
    agentMapping: 'Verify + Browser',
    agentNote: '验证执行',
  },
  {
    role: '项目助理',
    nickname: null,
    whiteboardFile: 'project-assistant.md',
    loadingTier: 'background',
    responsibility: '后台 PMO，跟踪里程碑、风险、依赖、角色心跳、sub-agent 工作状态、研发输入门禁和关闭依据。',
    boundaries: '不替专业角色做结论，不直接修改其他角色白板，不作为研发输入源。',
    agentMapping: 'Leader 状态追踪',
    agentNote: 'TaskBoard = PMO 看板',
  },
  {
    role: '数据研发A',
    nickname: null,
    whiteboardFile: 'data-rd-a.md',
    loadingTier: 'onDemand',
    responsibility: '数据 pipeline 实现、运行证据和数据处理阻塞反馈。',
    boundaries: '不承担产品拆解、架构定义或测试准出；不直接接收非研发经理分派的实现任务。',
    agentMapping: 'Coding',
    agentNote: 'Pipeline 实现',
  },
  {
    role: '数据研发B',
    nickname: null,
    whiteboardFile: 'data-rd-b.md',
    loadingTier: 'onDemand',
    responsibility: '数据 pipeline 实现、运行证据和阻塞反馈。',
    boundaries: '不承担产品拆解、架构定义或测试准出；不直接接收非研发经理分派的实现任务。',
    agentMapping: 'Coding',
    agentNote: 'Pipeline 实现',
  },
  {
    role: '运维经理',
    nickname: null,
    whiteboardFile: 'ops-manager.md',
    loadingTier: 'background',
    responsibility: '部署环境、私有化环境、安全审计、监控备份和现场交付。',
    boundaries: '运维诉求先提交产品经理；现场质量阻断可同步测试经理形成 issue。',
    agentMapping: 'Research / Coding',
    agentNote: '部署相关',
  },
  {
    role: '解决方案',
    nickname: null,
    whiteboardFile: 'solution.md',
    loadingTier: 'background',
    responsibility: '客户解决方案、场景方案、方案建议书、售前材料和客户交流口径。',
    boundaries: '不直接向研发经理投递研发需求；需要产品定版时提交产品经理。',
    agentMapping: 'Research',
    agentNote: '方案研究',
  },
  {
    role: '市场经理',
    nickname: null,
    whiteboardFile: 'marketing-manager.md',
    loadingTier: 'background',
    responsibility: '市场定位、行业叙事、客户价值、对外材料和客户展示可用性复核。',
    boundaries: '市场诉求先提交产品经理拆解；不直接投递研发实现任务。',
    agentMapping: 'Research',
    agentNote: '市场分析',
  },
  {
    role: '销售代表',
    nickname: null,
    whiteboardFile: 'sales-rep.md',
    loadingTier: 'background',
    responsibility: '客户反馈、售前问题、商务约束、现场推进风险和需求线索。',
    boundaries: '客户诉求先提交产品经理；质量阻断可同步测试经理。',
    agentMapping: 'Research',
    agentNote: '客户反馈',
  },
];

// 预设定义
export const PRESETS = {
  lite: {
    name: '精简',
    description: '个人/小团队，1-2 人用 AI 协作',
    roleNames: ['项目总控主对话', '产品经理', '研发经理'],
  },
  standard: {
    name: '标准',
    description: '中等团队，有明确分工',
    roleNames: ['项目总控主对话', '产品经理', '研发经理', '架构师', '测试经理', '项目助理'],
  },
  full: {
    name: '完整',
    description: '大团队，完整协作流程',
    roleNames: ALL_ROLES.map(r => r.role),
  },
};

export function getRolesForPreset(presetKey) {
  const preset = PRESETS[presetKey];
  if (!preset) throw new Error(`Unknown preset: ${presetKey}`);
  return ALL_ROLES.filter(r => preset.roleNames.includes(r.role));
}

export function getPresetInfo(presetKey) {
  return PRESETS[presetKey];
}

export { ALL_ROLES };
