#!/usr/bin/env node

const fs = require('node:fs');
const path = require('node:path');

const rootDir = path.resolve(__dirname, '..');
const args = process.argv.slice(2);

function readArg(name, fallback) {
  const index = args.indexOf(name);
  return index >= 0 && args[index + 1] ? args[index + 1] : fallback;
}

const inputFile = path.resolve(readArg('--input', path.join(rootDir, 'design-tokens', 'figma-tokens.json')));
const outputDir = path.resolve(readArg('--output', path.join(rootDir, 'src', 'theme')));

function fail(message) {
  console.error(`Design token generation failed: ${message}`);
  process.exit(1);
}

if (!fs.existsSync(inputFile)) {
  fail(`Input JSON not found at ${inputFile}. Export it from the Figma plugin first.`);
}

let exportData;
try {
  exportData = JSON.parse(fs.readFileSync(inputFile, 'utf8'));
} catch (error) {
  fail(`Could not parse ${inputFile}: ${error.message}`);
}

function splitName(name) {
  return String(name || '')
    .split('/')
    .map((part) => part.trim())
    .filter(Boolean);
}

function toIdentifier(value) {
  const words = String(value)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^A-Za-z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word, index) => index === 0
      ? word.toLowerCase()
      : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join('')
    .replace(/^[0-9]/, '_$&');
  if (!words) return 'unnamed';
  return words.charAt(0).toLowerCase() + words.slice(1);
}

function objectKey(value) {
  const key = toIdentifier(value);
  if (/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(key)) return key;
  return JSON.stringify(key);
}

function setNested(root, parts, value, originalName, sourceId) {
  let cursor = root;
  parts.forEach((part, index) => {
    const key = toIdentifier(part);
    if (index === parts.length - 1) {
      if (Object.prototype.hasOwnProperty.call(cursor, key)) {
        const existing = JSON.stringify(cursor[key]);
        const incoming = JSON.stringify(value);
        if (existing === incoming) {
          cursor[key] = value;
        } else {
          const suffix = toIdentifier(`${part}_${sourceId.slice(-6) || 'duplicate'}`);
          cursor[suffix] = value;
          console.warn(`Duplicate generated name "${originalName}" at "${parts.join('/')}". Added suffix "${suffix}".`);
        }
      } else {
        cursor[key] = value;
      }
      return;
    }
    if (!cursor[key] || typeof cursor[key] !== 'object' || Array.isArray(cursor[key])) {
      cursor[key] = {};
    }
    cursor = cursor[key];
  });
}

function serializeValue(value) {
  if (value === null || value === undefined) return undefined;
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    return value;
  }
  if (typeof value === 'object' && typeof value.aliasId === 'string') {
    return `alias:${value.aliasId}`;
  }
  return undefined;
}

function formatObject(value, indent = 0) {
  const pad = '  '.repeat(indent);
  const childPad = '  '.repeat(indent + 1);
  if (value === null) return 'null';
  if (typeof value === 'string') return JSON.stringify(value);
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  if (Array.isArray(value)) {
    if (value.length === 0) return '[]';
    return `[\n${value.map((item) => `${childPad}${formatObject(item, indent + 1)}`).join(',\n')}\n${pad}]`;
  }
  const entries = Object.entries(value);
  if (entries.length === 0) return '{}';
  return `{\n${entries
    .map(([key, item]) => {
      return `${childPad}${objectKey(key)}: ${formatObject(item, indent + 1)},`;
    })
    .join('\n')}\n${pad}}`;
}

const collections = Array.isArray(exportData.collections) ? exportData.collections : [];
const variables = Array.isArray(exportData.variables) ? exportData.variables : [];
const colorStyles = Array.isArray(exportData.colorStyles) ? exportData.colorStyles : [];
const warnings = [];

const colorByMode = {};
const lightDarkCandidates = {};
const numberTokens = { spacing: {}, radius: {}, typography: {}, shadows: {} };
const stringTokens = {};
const booleanTokens = {};

for (const variable of variables) {
  const valuesByMode = variable.valuesByMode || {};
  for (const [modeId, modeValue] of Object.entries(valuesByMode)) {
    const modeName = modeValue.modeName || modeId;
    if (!lightDarkCandidates[modeName]) lightDarkCandidates[modeName] = {};
    if (!colorByMode[modeName]) colorByMode[modeName] = {};

    const resolved = serializeValue(modeValue.resolved);
    const raw = serializeValue(modeValue.raw);
    const value = resolved !== undefined ? resolved : raw;
    if (value === undefined) {
      warnings.push(`Missing value: ${variable.collectionName || 'Unknown collection'} / ${variable.name} (${modeName})`);
      continue;
    }

    const parts = splitName(variable.name);
    if (variable.resolvedType === 'COLOR') {
      setNested(colorByMode[modeName], parts, value, variable.name, variable.id);
    } else if (variable.resolvedType === 'FLOAT') {
      const numberValue = typeof value === 'number' ? value : null;
      if (numberValue !== null) {
        const collectionName = String(variable.collectionName || '').toLowerCase();
        const name = parts.join('/').toLowerCase();
        const target =
          collectionName.includes('radius') || name.includes('radius') ? numberTokens.radius :
          collectionName.includes('shadow') || name.includes('shadow') ? numberTokens.shadows :
          name.includes('line-height') || name.includes('font-size') || name.includes('letter-spacing') ?
            numberTokens.typography :
          numberTokens.spacing;
        setNested(target, parts, numberValue, variable.name, variable.id);
      } else {
        warnings.push(`Unsupported FLOAT value: ${variable.name} (${modeName})`);
      }
    } else if (variable.resolvedType === 'STRING') {
      if (typeof value === 'string') setNested(stringTokens, parts, value, variable.name, variable.id);
      else warnings.push(`Unsupported STRING value: ${variable.name} (${modeName})`);
    } else if (variable.resolvedType === 'BOOLEAN') {
      if (typeof value === 'boolean') setNested(booleanTokens, parts, value, variable.name, variable.id);
      else warnings.push(`Unsupported BOOLEAN value: ${variable.name} (${modeName})`);
    } else {
      warnings.push(`Unsupported type "${variable.resolvedType}": ${variable.name}`);
    }
  }
}

for (const style of colorStyles) {
  if (!style.value) {
    warnings.push(`Missing color style value: ${style.name}`);
    continue;
  }
  const parts = splitName(style.name);
  setNested(colorByMode.default || (colorByMode.default = {}), parts, style.value, style.name, style.id);
}

const modeNames = Object.keys(colorByMode).filter((name) => name !== 'default');
const lightModeName = modeNames.find((name) => name.toLowerCase().includes('light'));
const darkModeName = modeNames.find((name) => name.toLowerCase().includes('dark'));
const defaultColors = colorByMode.default && Object.keys(colorByMode.default).length
  ? colorByMode.default
  : (lightModeName ? colorByMode[lightModeName] : modeNames.length ? colorByMode[modeNames[0]] : {});

fs.mkdirSync(outputDir, { recursive: true });

const sourceMetadata = {
  schemaVersion: exportData.schemaVersion ?? 1,
  exportedAt: exportData.exportedAt ?? null,
  fileName: exportData.fileName ?? null,
  collections: collections.map(({ id, name, modes, defaultModeId }) => ({
    id,
    name,
    modes,
    defaultModeId,
  })),
  variables: variables.map(({ id, name, description, collectionName, resolvedType, valuesByMode }) => ({
    id,
    name,
    description,
    collectionName,
    resolvedType,
    valuesByMode,
  })),
  colorStyles: colorStyles.map(({ id, name, value }) => ({ id, name, value })),
};

const metadataExport = `export const DesignTokenMetadata = ${formatObject(sourceMetadata, 0)} as const;\n`;

fs.writeFileSync(
  path.join(outputDir, 'colors.ts'),
  [
    '// Generated by scripts/generate-design-tokens.js. Do not edit manually.',
    '',
    `export const Colors = ${formatObject(defaultColors, 0)} as const;`,
    '',
    lightModeName
      ? `export const LightColors = ${formatObject(colorByMode[lightModeName], 0)} as const;`
      : 'export const LightColors = Colors;',
    '',
    darkModeName
      ? `export const DarkColors = ${formatObject(colorByMode[darkModeName], 0)} as const;`
      : 'export const DarkColors = Colors;',
    '',
    metadataExport,
  ].join('\n'),
);

fs.writeFileSync(
  path.join(outputDir, 'spacing.ts'),
  [
    '// Generated by scripts/generate-design-tokens.js. Do not edit manually.',
    '',
    `export const Spacing = ${formatObject(numberTokens.spacing, 0)} as const;`,
    '',
  ].join('\n'),
);

fs.writeFileSync(
  path.join(outputDir, 'typography.ts'),
  [
    '// Generated by scripts/generate-design-tokens.js. Do not edit manually.',
    '',
    `export const Typography = ${formatObject(numberTokens.typography, 0)} as const;`,
    '',
    `export const StringTokens = ${formatObject(stringTokens, 0)} as const;`,
    '',
  ].join('\n'),
);

fs.writeFileSync(
  path.join(outputDir, 'radius.ts'),
  [
    '// Generated by scripts/generate-design-tokens.js. Do not edit manually.',
    '',
    `export const Radius = ${formatObject(numberTokens.radius, 0)} as const;`,
    '',
  ].join('\n'),
);

fs.writeFileSync(
  path.join(outputDir, 'shadows.ts'),
  [
    '// Generated by scripts/generate-design-tokens.js. Do not edit manually.',
    '',
    `export const Shadows = ${formatObject(numberTokens.shadows, 0)} as const;`,
    '',
  ].join('\n'),
);

fs.writeFileSync(
  path.join(outputDir, 'booleans.ts'),
  [
    '// Generated by scripts/generate-design-tokens.js. Do not edit manually.',
    '',
    `export const Booleans = ${formatObject(booleanTokens, 0)} as const;`,
    '',
  ].join('\n'),
);

fs.writeFileSync(
  path.join(outputDir, 'index.ts'),
  [
    '// Generated by scripts/generate-design-tokens.js. Do not edit manually.',
    "export * from './colors';",
    "export * from './spacing';",
    "export * from './typography';",
    "export * from './radius';",
    "export * from './shadows';",
    "export * from './booleans';",
    '',
  ].join('\n'),
);

for (const warning of warnings) {
  console.warn(`Warning: ${warning}`);
}

console.log(
  `Generated design tokens in ${path.relative(rootDir, outputDir)} ` +
    `from ${path.relative(rootDir, inputFile)}.`,
);
