import crypto from 'node:crypto';

/**
 * 生成 4 位随机字母数字短码
 */
export function shortId() {
  return crypto.randomBytes(2).toString('hex');
}

/**
 * 按 loadingTier 分组角色
 */
export function groupByTier(roles) {
  const groups = { core: [], onDemand: [], background: [] };
  for (const role of roles) {
    const tier = role.loadingTier || 'background';
    if (groups[tier]) groups[tier].push(role);
  }
  return groups;
}
