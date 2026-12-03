'use strict';
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, 'commands');
const registry = Object.create(null);
function load(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) load(full);
    else if (entry.isFile() && entry.name.endsWith('.js')) {
      const plugin = require(full);
      for (const command of plugin.commands || []) {
        if (!registry[command]) registry[command] = plugin.handler;
      }
    }
  }
}
load(root);
module.exports = registry;
module.exports.commandCount = Object.keys(registry).length;
