const { generateBadge, generateBatchBadges } = require('./index.js');

console.log('Running tests...\n');

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`✓ ${name}`);
    passed++;
  } catch (error) {
    console.log(`✗ ${name}`);
    console.log(`  Error: ${error.message}`);
    failed++;
  }
}

function assertEqual(actual, expected, message) {
  if (actual !== expected) {
    throw new Error(message || `Expected "${expected}" but got "${actual}"`);
  }
}

// Test basic badge generation
test('Generate GitHub stars badge', () => {
  const badge = generateBadge('github-stars', { repo: 'user/repo' });
  assertEqual(badge, '![GitHub stars](https://img.shields.io/github/stars/user/repo)');
});

test('Generate npm version badge', () => {
  const badge = generateBadge('npm-version', { package: 'express' });
  assertEqual(badge, '![npm version](https://img.shields.io/npm/v/express)');
});

test('Generate custom badge', () => {
  const badge = generateBadge('custom', { 
    label: 'build', 
    message: 'passing', 
    color: 'green' 
  });
  assertEqual(badge, '![build](https://img.shields.io/badge/build-passing-green)');
});

test('Generate badge with style', () => {
  const badge = generateBadge('github-forks', { 
    repo: 'user/repo', 
    style: 'flat-square' 
  });
  assertEqual(badge, '![GitHub forks](https://img.shields.io/github/forks/user/repo?style=flat-square)');
});

test('Generate license badge', () => {
  const badge = generateBadge('license', { license: 'MIT' });
  assertEqual(badge, '![License](https://img.shields.io/badge/license-MIT-blue)');
});

test('Generate PyPI version badge', () => {
  const badge = generateBadge('pypi-version', { package: 'requests' });
  assertEqual(badge, '![PyPI version](https://img.shields.io/pypi/v/requests)');
});

test('Generate Docker pulls badge', () => {
  const badge = generateBadge('docker-pulls', { image: 'nginx' });
  assertEqual(badge, '![Docker pulls](https://img.shields.io/docker/pulls/nginx)');
});

test('Batch badge generation', () => {
  const config = {
    badges: [
      { type: 'github-stars', repo: 'user/repo' },
      { type: 'custom', label: 'test', message: 'ok', color: 'blue' }
    ]
  };
  const badges = generateBatchBadges(config);
  assertEqual(badges.length, 2);
  assertEqual(badges[0], '![GitHub stars](https://img.shields.io/github/stars/user/repo)');
  assertEqual(badges[1], '![test](https://img.shields.io/badge/test-ok-blue)');
});

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
