#!/usr/bin/env node

const { generateBadge, generateBatchBadges } = require('./index.js');
const fs = require('fs');

const args = process.argv.slice(2);

if (args.length === 0 || args[0] === '--help' || args[0] === '-h') {
  console.log(`
Markdown Badge Generator

Usage:
  badge-gen <type> [options]
  badge-gen batch <config-file>

Badge Types:
  github-stars <repo>       GitHub repository stars
  github-forks <repo>       GitHub repository forks
  github-issues <repo>      GitHub open issues
  npm-version <package>     npm package version
  npm-downloads <package>   npm package downloads
  pypi-version <package>    PyPI package version
  docker-pulls <image>      Docker Hub pulls
  license <license>         License badge
  custom                    Custom badge

Options:
  --style <style>           Badge style (flat, flat-square, plastic, for-the-badge, social)
  --label <text>            Custom label (for custom badges)
  --message <text>          Custom message (for custom badges)
  --color <color>           Custom color (for custom badges)

Examples:
  badge-gen github-stars miasus-agentic/markdown-badge-generator
  badge-gen custom --label "build" --message "passing" --color "green"
  badge-gen npm-version express --style for-the-badge
  badge-gen batch badges.json
`);
  process.exit(0);
}

const type = args[0];
const options = {};
let target = args[1];

// Parse options
for (let i = 1; i < args.length; i++) {
  if (args[i] === '--style' && args[i + 1]) {
    options.style = args[i + 1];
    i++;
  } else if (args[i] === '--label' && args[i + 1]) {
    options.label = args[i + 1];
    i++;
  } else if (args[i] === '--message' && args[i + 1]) {
    options.message = args[i + 1];
    i++;
  } else if (args[i] === '--color' && args[i + 1]) {
    options.color = args[i + 1];
    i++;
  } else if (!args[i].startsWith('--') && i === 1) {
    target = args[i];
  }
}

if (type === 'batch') {
  if (!target) {
    console.error('Error: Please provide a config file path');
    process.exit(1);
  }
  
  try {
    const config = JSON.parse(fs.readFileSync(target, 'utf8'));
    const badges = generateBatchBadges(config);
    badges.forEach(badge => console.log(badge));
  } catch (error) {
    console.error('Error reading config file:', error.message);
    process.exit(1);
  }
} else {
  if (type === 'custom') {
    if (!options.label || !options.message) {
      console.error('Error: Custom badges require --label and --message');
      process.exit(1);
    }
  } else if (!target) {
    console.error(`Error: Please provide a target for ${type}`);
    process.exit(1);
  }
  
  options.repo = target;
  options.package = target;
  options.image = target;
  options.license = target;
  
  const badge = generateBadge(type, options);
  console.log(badge);
}
