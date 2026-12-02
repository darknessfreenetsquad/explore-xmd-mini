'use strict';

const fs = require('fs');
const path = require('path');

const featureDir = path.join(__dirname, 'features');
const apiDir = path.join(__dirname, 'api');

function loadModules(directory) {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory)
    .filter(name => name.endsWith('.js'))
    .sort()
    .map(name => require(path.join(directory, name)));
}

const features = loadModules(featureDir);
const apiPlugins = loadModules(apiDir);
const featureMap = new Map(features.map(feature => [feature.id, feature]));
const apiCommands = new Map();

// Keep the original command engine intact as a compatibility plugin while
// individual legacy command handlers are migrated into feature plugins.
const legacyCore = (...args) => require('../XliconV4.core')(...args);

for (const plugin of apiPlugins) {
  for (const command of plugin.commands || []) {
    const key = String(command).toLowerCase();
    if (apiCommands.has(key)) throw new Error('[EXPLORE MD plugins] Duplicate API command: ' + key);
    apiCommands.set(key, plugin);
  }
}

function getText(message) {
  const directText = typeof message.text === 'string' ? message.text.trim() : '';
  if (directText) return directText;
  const bodyText = typeof message.body === 'string' ? message.body.trim() : '';
  if (bodyText) return bodyText;
  const content = message.message || {};
  return String(content.conversation || content.extendedTextMessage?.text ||
    content.imageMessage?.caption || content.videoMessage?.caption || '').trim();
}

function getButtonId(message) {
  // WhatsApp list selections use singleSelectReply; native buttons use paramsJson.
  const rowId = message.msg?.singleSelectReply?.selectedRowId ||
    message.msg?.listResponseMessage?.singleSelectReply?.selectedRowId ||
    message.message?.listResponseMessage?.singleSelectReply?.selectedRowId;
  if (typeof rowId === 'string' && rowId) return rowId;

  const params = message.msg?.nativeFlowResponseMessage?.paramsJson ||
    message.message?.interactiveResponseMessage?.nativeFlowResponseMessage?.paramsJson;
  if (typeof params === 'string') {
    try {
      const parsed = JSON.parse(params);
      if (typeof parsed.id === 'string') return parsed.id;
      if (typeof parsed.selectedRowId === 'string') return parsed.selectedRowId;
    } catch (_) {}
  }
  return '';
}

function getSections(feature, prefix) {
  const rows = feature.items.map(item => ({
    title: item.title,
    description: item.description || 'Open ' + item.title,
    rowId: item.command ? prefix + item.command : 'explore:category:' + item.category
  }));
  rows.push({ title: '⬅️ Back to main menu', description: 'Return to categories', rowId: 'explore:home' });
  return [{ title: feature.title, rows }];
}

async function showHome(bot, message) {
  const sections = [{
    title: 'EXPLORE MD PLUGINS',
    rows: features.map(feature => ({
      title: feature.icon + ' ' + feature.title,
      description: feature.description,
      rowId: 'explore:category:' + feature.id
    }))
  }];
  await bot.sendList(message.chat, sections, message, {
    header: global.botname || 'EXPLORE MD',
    body: 'Choose a feature category below. Every category and feature is opened using WhatsApp buttons.\n' + (global.footer || ''),
    title: 'OPEN MENU'
  });
}

async function handle(bot, message, chatUpdate, store) {
  try {
    if (!message || !message.chat) return false;
    const prefix = String(global.xprefix || '.');
    const buttonId = getButtonId(message);
    const body = buttonId || getText(message);

    if (body === 'explore:home') {
      await showHome(bot, message);
      return true;
    }

    if (body.startsWith('explore:category:')) {
      const id = body.slice('explore:category:'.length);
      const feature = featureMap.get(id);
      if (!feature) {
        await bot.sendMessage(message.chat, { text: 'That menu category is unavailable. Open .menu to try again.' }, { quoted: message });
        return true;
      }
      await bot.sendList(message.chat, getSections(feature, prefix), message, {
        header: global.botname || 'EXPLORE MD',
        body: feature.description + '\nChoose a feature below.',
        title: feature.title
      });
      return true;
    }

    const commandText = body.startsWith(prefix) ? body.slice(prefix.length).trim() : '';
    const command = commandText ? commandText.split(/\s+/)[0].toLowerCase() : '';
    if (['menu', 'help', 'alive'].includes(command) && !buttonId) {
      await showHome(bot, message);
      return true;
    }

    const apiPlugin = apiCommands.get(command);
    if (apiPlugin) {
      const args = commandText.split(/\s+/).slice(1);
      await apiPlugin.run({
        bot,
        message,
        command,
        args,
        text: args.join(' '),
        prefix
      });
      return true;
    }

    // Every non-plugin command continues through the original command engine.
    // This prevents existing commands from disappearing during migration.
    await legacyCore(bot, message, chatUpdate, store);
    return true;
  } catch (error) {
    console.error('[EXPLORE MD plugins] Dispatch error:', error);
    try {
      await bot.sendMessage(message.chat, { text: 'This feature is temporarily unavailable. Please try again.' }, { quoted: message });
    } catch (sendError) {
      console.error('[EXPLORE MD plugins] Error reply failed:', sendError);
    }
    return true;
  }
}

module.exports = { handle, features };
