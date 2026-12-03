#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const acorn = require('acorn');

const root = path.resolve(__dirname, '..');
const handlerPath = path.join(root, 'plugins', 'explore-command-handler.js');
const registryPath = path.join(root, 'plugins', 'command-registry.js');
const source = fs.readFileSync(handlerPath, 'utf8');
const ast = acorn.parse(source, { ecmaVersion: 'latest', sourceType: 'script' });

function walk(node, visit) {
  if (!node || typeof node !== 'object') return;
  visit(node);
  for (const key of Object.keys(node)) {
    if (key === 'start' || key === 'end' || key === 'loc') continue;
    const value = node[key];
    if (Array.isArray(value)) value.forEach(child => walk(child, visit));
    else walk(value, visit);
  }
}

let commandSwitch;
walk(ast, node => {
  if (node.type === 'SwitchStatement' && node.discriminant.type === 'Identifier' && node.discriminant.name === 'isCommand') {
    commandSwitch = node;
  }
});
if (!commandSwitch) throw new Error('Could not find switch(isCommand)');

function collectTopLevelNames(program) {
  const names = new Set();
  function addPattern(pattern) {
    if (!pattern) return;
    if (pattern.type === 'Identifier') names.add(pattern.name);
    else if (pattern.type === 'RestElement') addPattern(pattern.argument);
    else if (pattern.type === 'AssignmentPattern') addPattern(pattern.left);
    else if (pattern.type === 'ObjectPattern') pattern.properties.forEach(property => addPattern(property.type === 'RestElement' ? property.argument : property.value));
    else if (pattern.type === 'ArrayPattern') pattern.elements.forEach(addPattern);
  }
  for (const statement of program.body) {
    if (statement.type === 'VariableDeclaration') {
      for (const declaration of statement.declarations) {
        addPattern(declaration.id);
      }
    } else if (statement.type === 'FunctionDeclaration' || statement.type === 'ClassDeclaration') {
      if (statement.id) names.add(statement.id.name);
    }
  }
  return names;
}

function findHandlerFunction(program) {
  let result;
  walk(program, node => {
    if (node.type === 'ArrowFunctionExpression' && node.body.type === 'BlockStatement' &&
        node.body.start < commandSwitch.start && node.body.end > commandSwitch.end) result = node;
  });
  return result;
}

const handlerFunction = findHandlerFunction(ast);
if (!handlerFunction) throw new Error('Could not find command handler function');

const contextNames = collectTopLevelNames(ast);
for (const parameter of handlerFunction.params) {
  if (parameter.type === 'Identifier') contextNames.add(parameter.name);
}
function findPath(node, target, pathNodes = []) {
  if (!node || typeof node !== 'object') return null;
  const nextPath = pathNodes.concat(node);
  if (node === target) return nextPath;
  for (const key of Object.keys(node)) {
    if (key === 'start' || key === 'end' || key === 'loc') continue;
    const value = node[key];
    if (Array.isArray(value)) {
      for (const child of value) {
        const found = findPath(child, target, nextPath);
        if (found) return found;
      }
    } else {
      const found = findPath(value, target, nextPath);
      if (found) return found;
    }
  }
  return null;
}
const switchPath = findPath(handlerFunction, commandSwitch) || [];
const visibleBlocks = new Set(switchPath.filter(node => node.type === 'BlockStatement'));
function addPatternToContext(pattern) {
  if (!pattern) return;
  if (pattern.type === 'Identifier') contextNames.add(pattern.name);
  else if (pattern.type === 'RestElement') addPatternToContext(pattern.argument);
  else if (pattern.type === 'AssignmentPattern') addPatternToContext(pattern.left);
  else if (pattern.type === 'ObjectPattern') pattern.properties.forEach(property => addPatternToContext(property.type === 'RestElement' ? property.argument : property.value));
  else if (pattern.type === 'ArrayPattern') pattern.elements.forEach(addPatternToContext);
}
function collectVisibleDeclarations(node, ancestors = []) {
  if (!node || typeof node !== 'object' || node.start >= commandSwitch.start) return;
  const nextAncestors = ancestors.concat(node);
  const hasInaccessibleScope = nextAncestors.some(item => item !== handlerFunction && (item.type === 'ForStatement' || item.type === 'ForInStatement' || item.type === 'ForOfStatement' || item.type === 'WhileStatement' || item.type === 'DoWhileStatement' || item.type === 'CatchClause' || item.type === 'FunctionDeclaration' || item.type === 'FunctionExpression' || item.type === 'ArrowFunctionExpression'));
  if (node.type === 'VariableDeclaration' && !hasInaccessibleScope && nextAncestors.filter(item => item.type === 'BlockStatement').every(block => visibleBlocks.has(block))) {
    node.declarations.forEach(declaration => addPatternToContext(declaration.id));
  }
  if (node.type === 'FunctionDeclaration' && node.id) contextNames.add(node.id.name);
  for (const key of Object.keys(node)) {
    if (key === 'start' || key === 'end' || key === 'loc') continue;
    const value = node[key];
    if (Array.isArray(value)) value.forEach(child => collectVisibleDeclarations(child, nextAncestors));
    else collectVisibleDeclarations(value, nextAncestors);
  }
}
collectVisibleDeclarations(handlerFunction.body);
contextNames.delete('commandPlugins');
contextNames.delete('__pluginContext');

function safeName(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'command';
}

function categoryFor(commands) {
  const text = commands.join(' ').toLowerCase();
  const game = /^(game|slot|casino|dice|tictactoe|ttt|rps|suit|saw|truth|dare|quiz|math|tebak|delux|simsimi|jadian|jodoh|couple|family|guess|answer|blackjack|arcade|coin|rob|steal|daily|weekly|monthly|transfer|buy|sell|limit|uang|balance|claim|adventure|fight|hunt|fishing|spin|akinator|chess|checkers)/.test(text) || /\b(game|slot|casino|dice|tictactoe|truth|dare|quiz|math|tebak|rob|steal|transfer|balance|coin)\b/.test(text);
  if (game) return 'games';
  const downloader = /\b(yt|youtube|mp3|mp4|tiktok|instagram|facebook|twitter|xvideo|xnxx|mediafire|mega|download|dl|apk|soundcloud|spotify|pinterest|wallpaper|gdrive|play|song|video|audio|sticker|image|img)\b/.test(text);
  if (downloader) return 'downloader';
  if (/anime|manga|mal|waifu/.test(text)) return 'anime';
  if (/group|gc|admin|tagall|antilink|welcome|goodbye|mute|promote|demote|kick|add|ban|warn/.test(text)) return 'group';
  if (/owner|self|public|restart|shutdown|set(bot|owner|prefix|menu|img|vid)|pair|session|backup/.test(text)) return 'owner';
  if (/menu|help|alive|list/.test(text)) return 'menus';
  if (/ai|gpt|chat|translate|tts|voice|define|lyrics|weather|wiki|google|search|github|currency|sports|score/.test(text)) return 'tools';
  return 'general';
}

function outerSwitchBreaks(caseNode) {
  const breaks = [];
  function scan(node, nearestBreakable) {
    if (!node || typeof node !== 'object') return;
    let nextBreakable = nearestBreakable;
    if (node.type === 'SwitchStatement' || node.type === 'ForStatement' || node.type === 'ForInStatement' || node.type === 'ForOfStatement' || node.type === 'WhileStatement' || node.type === 'DoWhileStatement') {
      nextBreakable = node;
    }
    if (node.type === 'BreakStatement' && nearestBreakable === commandSwitch) {
      breaks.push([node.start, node.end]);
      return;
    }
    for (const key of Object.keys(node)) {
      if (key === 'start' || key === 'end' || key === 'loc') continue;
      const value = node[key];
      if (Array.isArray(value)) value.forEach(child => scan(child, nextBreakable));
      else scan(value, nextBreakable);
    }
  }
  caseNode.consequent.forEach(statement => scan(statement, commandSwitch));
  return breaks;
}

const groups = [];
let pendingCommands = [];
for (const switchCase of commandSwitch.cases) {
  const currentCommand = switchCase.test
    ? (typeof switchCase.test.value === 'string' ? switchCase.test.value : source.slice(switchCase.test.start, switchCase.test.end))
    : '__default__';
  pendingCommands.push(currentCommand);
  const bodyStatements = switchCase.consequent;
  let body = bodyStatements.length
    ? source.slice(bodyStatements[0].start, bodyStatements[bodyStatements.length - 1].end)
    : '';
  const breakRanges = outerSwitchBreaks(switchCase);
  for (const [start, end] of breakRanges.sort((a, b) => b[0] - a[0])) {
    const localStart = start - (bodyStatements[0]?.start || start);
    const localEnd = end - (bodyStatements[0]?.start || start);
    body = body.slice(0, localStart) + body.slice(localEnd);
  }
  if (bodyStatements.length || currentCommand === '__default__') {
    groups.push({ commands: pendingCommands, body, category: categoryFor(pendingCommands) });
    pendingCommands = [];
  }
}
if (pendingCommands.length) groups.push({ commands: pendingCommands, body: '', category: categoryFor(pendingCommands) });

const pluginRoot = path.join(root, 'plugins', 'commands');
fs.rmSync(pluginRoot, { recursive: true, force: true });
for (const category of ['games', 'downloader', 'anime', 'group', 'owner', 'menus', 'tools', 'general']) {
  fs.mkdirSync(path.join(pluginRoot, category), { recursive: true });
}

const files = [];
for (const group of groups) {
  if (group.commands[0] === '__default__') continue;
  const name = safeName(group.commands[0]);
  const filename = `${name}.js`;
  const filePath = path.join(pluginRoot, group.category, filename);
  let finalPath = filePath;
  let suffix = 2;
  while (files.some(file => file.path === finalPath)) {
    finalPath = path.join(pluginRoot, group.category, `${name}-${suffix++}.js`);
  }
  const commandList = JSON.stringify(group.commands);
  const content = `// Generated from plugins/explore-command-handler.js; keep command logic here.\n\nconst commands = ${commandList};\n\nasync function handler(context) {\n  // The context object preserves the original handler's command-local API.\n  with (context) {\n${group.body.split('\n').map(line => `    ${line}`).join('\n')}\n  }\n}\n\nmodule.exports = { commands, handler };\n`;
  fs.writeFileSync(finalPath, content);
  files.push({ path: finalPath, commands: group.commands, category: group.category });
}

const registryLines = [
  "'use strict';",
  "const fs = require('fs');",
  "const path = require('path');",
  "const root = path.join(__dirname, 'commands');",
  "const registry = Object.create(null);",
  "function load(dir) {",
  "  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {",
  "    const full = path.join(dir, entry.name);",
  "    if (entry.isDirectory()) load(full);",
  "    else if (entry.isFile() && entry.name.endsWith('.js')) {",
  "      const plugin = require(full);",
  "      for (const command of plugin.commands || []) {",
  "        if (!registry[command]) registry[command] = plugin.handler;",
  "      }",
  "    }",
  "  }",
  "}",
  "load(root);",
  "module.exports = registry;",
  "module.exports.commandCount = Object.keys(registry).length;",
  ''
];
fs.writeFileSync(registryPath, registryLines.join('\n'));

const contextLiteral = [...contextNames].sort().map(name => `    ${name}: ${name}`).join(',\n');
const dispatch = `const __pluginContext = {\n${contextLiteral}\n};\nconst __commandPlugin = commandPlugins[isCommand];\nif (__commandPlugin) return __commandPlugin(__pluginContext);`;
const replacementStart = commandSwitch.start;
const replacementEnd = commandSwitch.end;
const updated = source.slice(0, replacementStart) + dispatch + source.slice(replacementEnd);
const importNeedle = "const trashcore = require('../lib/trashcore');";
if (!updated.includes(importNeedle)) throw new Error('Plugin import insertion point not found');
const withImport = updated.replace(importNeedle, `${importNeedle}\nconst commandPlugins = require('./command-registry');`);
fs.writeFileSync(handlerPath, withImport);

console.log(`Generated ${files.length} plugin files for ${groups.length} command cases.`);
console.log(`Registry commands: ${files.reduce((sum, file) => sum + file.commands.length, 0)}`);
console.log(`Context names: ${contextNames.size}`);
console.log(`Categories: ${JSON.stringify(files.reduce((out, file) => { out[file.category] = (out[file.category] || 0) + 1; return out; }, {}))}`);
