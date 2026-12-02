'use strict';

// Single entry point for all WhatsApp commands.
// The plugin loader routes menu/API commands and delegates all other commands
// to the preserved legacy engine until their individual plugin migrations finish.
module.exports = async (bot, message, chatUpdate, store) => {
  return require('./plugins').handle(bot, message, chatUpdate, store);
};
