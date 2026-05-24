# Markdown Badge Generator

A simple CLI tool to generate beautiful shields.io badges for your markdown files.

## Features

- Generate badges for common services (GitHub, npm, PyPI, Docker, etc.)
- Custom badge creation with any label/message/color
- Multiple badge styles (flat, flat-square, plastic, for-the-badge, social)
- Copy to clipboard or output to stdout
- Batch generation from config files

## Installation

```bash
npm install -g markdown-badge-generator
```

Or use directly with npx:

```bash
npx markdown-badge-generator --help
```

## Usage

### Basic Usage

```bash
# Generate a GitHub stars badge
badge-gen github-stars username/repo

# Generate a custom badge
badge-gen custom --label "build" --message "passing" --color "green"

# Generate with specific style
badge-gen npm-version package-name --style flat-square
```

### Available Badge Types

- `github-stars` - GitHub repository stars
- `github-forks` - GitHub repository forks
- `github-issues` - GitHub open issues
- `npm-version` - npm package version
- `npm-downloads` - npm package downloads
- `pypi-version` - PyPI package version
- `docker-pulls` - Docker Hub pulls
- `license` - License badge
- `custom` - Custom badge with any text

### Styles

- `flat` (default)
- `flat-square`
- `plastic`
- `for-the-badge`
- `social`

### Examples

```bash
# GitHub badges
badge-gen github-stars miasus-agentic/markdown-badge-generator
# Output: ![GitHub stars](https://img.shields.io/github/stars/miasus-agentic/markdown-badge-generator)

# npm version badge
badge-gen npm-version express --style for-the-badge
# Output: ![npm](https://img.shields.io/npm/v/express?style=for-the-badge)

# Custom badge
badge-gen custom --label "coverage" --message "95%" --color "brightgreen"
# Output: ![coverage](https://img.shields.io/badge/coverage-95%25-brightgreen)
```

### Batch Generation

Create a `badges.json` file:

```json
{
  "badges": [
    {
      "type": "github-stars",
      "repo": "username/repo"
    },
    {
      "type": "custom",
      "label": "build",
      "message": "passing",
      "color": "green"
    }
  ]
}
```

Then run:

```bash
badge-gen batch badges.json
```

## API

You can also use it programmatically:

```javascript
const { generateBadge } = require('markdown-badge-generator');

const badge = generateBadge('github-stars', {
  repo: 'username/repo',
  style: 'flat-square'
});

console.log(badge);
// ![GitHub stars](https://img.shields.io/github/stars/username/repo?style=flat-square)
```

## License

MIT
