/**
 * Markdown Badge Generator
 * Generate shields.io badges for markdown files
 */

const SHIELDS_BASE = 'https://img.shields.io';

/**
 * Encode text for URL
 */
function encodeText(text) {
  return encodeURIComponent(text).replace(/%20/g, '%20');
}

/**
 * Generate a badge URL
 */
function generateBadgeUrl(type, options = {}) {
  const style = options.style ? `?style=${options.style}` : '';
  
  switch (type) {
    case 'github-stars':
      return `${SHIELDS_BASE}/github/stars/${options.repo}${style}`;
    
    case 'github-forks':
      return `${SHIELDS_BASE}/github/forks/${options.repo}${style}`;
    
    case 'github-issues':
      return `${SHIELDS_BASE}/github/issues/${options.repo}${style}`;
    
    case 'npm-version':
      return `${SHIELDS_BASE}/npm/v/${options.package}${style}`;
    
    case 'npm-downloads':
      return `${SHIELDS_BASE}/npm/dm/${options.package}${style}`;
    
    case 'pypi-version':
      return `${SHIELDS_BASE}/pypi/v/${options.package}${style}`;
    
    case 'docker-pulls':
      return `${SHIELDS_BASE}/docker/pulls/${options.image}${style}`;
    
    case 'license':
      return `${SHIELDS_BASE}/badge/license-${encodeText(options.license)}-blue${style}`;
    
    case 'custom':
      const color = options.color || 'blue';
      return `${SHIELDS_BASE}/badge/${encodeText(options.label)}-${encodeText(options.message)}-${color}${style}`;
    
    default:
      throw new Error(`Unknown badge type: ${type}`);
  }
}

/**
 * Generate a markdown badge
 */
function generateBadge(type, options = {}) {
  const url = generateBadgeUrl(type, options);
  
  let altText = '';
  switch (type) {
    case 'github-stars':
      altText = 'GitHub stars';
      break;
    case 'github-forks':
      altText = 'GitHub forks';
      break;
    case 'github-issues':
      altText = 'GitHub issues';
      break;
    case 'npm-version':
      altText = 'npm version';
      break;
    case 'npm-downloads':
      altText = 'npm downloads';
      break;
    case 'pypi-version':
      altText = 'PyPI version';
      break;
    case 'docker-pulls':
      altText = 'Docker pulls';
      break;
    case 'license':
      altText = 'License';
      break;
    case 'custom':
      altText = options.label || 'badge';
      break;
  }
  
  return `![${altText}](${url})`;
}

/**
 * Generate multiple badges from a config object
 */
function generateBatchBadges(config) {
  if (!config.badges || !Array.isArray(config.badges)) {
    throw new Error('Config must have a "badges" array');
  }
  
  return config.badges.map(badgeConfig => {
    const { type, ...options } = badgeConfig;
    return generateBadge(type, options);
  });
}

module.exports = {
  generateBadge,
  generateBadgeUrl,
  generateBatchBadges
};
