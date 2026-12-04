#!/usr/bin/env node
'use strict';

const assert = require('node:assert/strict');
const registry = require('../plugins/command-registry');
const { buildInteractiveButtons, QUICK_BUTTONS, CATEGORY_BUTTONS } = require('../plugins/menus/interactive-menu');

const prefix = '.';
const buttons = buildInteractiveButtons(prefix, registry);
assert.equal(buttons.length, 4, 'expected three quick replies and one category selector');

const ids = [];
for (const button of buttons) {
  assert.ok(['quick_reply', 'single_select'].includes(button.name), `unsupported button type: ${button.name}`);
  const params = typeof button.buttonParamsJson === 'string' ? JSON.parse(button.buttonParamsJson) : button.buttonParamsJson;
  if (button.name === 'quick_reply') ids.push(params.id);
  if (button.name === 'single_select') {
    for (const row of params.sections.flatMap(section => section.rows)) ids.push(row.id);
  }
}
assert.equal(new Set(ids).size, ids.length, 'duplicate button IDs found');
for (const id of ids) {
  assert.ok(id.startsWith(prefix), `button ID does not use configured prefix: ${id}`);
  const command = id.slice(prefix.length).trim().split(/\s+/)[0].toLowerCase();
  assert.equal(typeof registry[command], 'function', `button command is not registered: ${command}`);
}

function normalizeLegacy(message) {
  return message.buttonsResponseMessage?.selectedButtonId
    || message.listResponseMessage?.singleSelectReply?.selectedRowId
    || message.templateButtonReplyMessage?.selectedId;
}
function normalizeNative(paramsJson) {
  return JSON.parse(paramsJson).id;
}

for (const id of ids) {
  assert.equal(normalizeLegacy({ buttonsResponseMessage: { selectedButtonId: id } }), id);
  assert.equal(normalizeLegacy({ listResponseMessage: { singleSelectReply: { selectedRowId: id } } }), id);
  assert.equal(normalizeLegacy({ templateButtonReplyMessage: { selectedId: id } }), id);
  assert.equal(normalizeNative(JSON.stringify({ id })), id);
}

console.log(JSON.stringify({
  commandCount: registry.commandCount,
  quickButtons: QUICK_BUTTONS.length,
  categoryButtons: CATEGORY_BUTTONS.length,
  payloadButtons: buttons.length,
  testedButtonIds: ids
}, null, 2));
