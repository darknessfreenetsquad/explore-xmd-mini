'use strict';

const api = require('../../lib/eliteprotech');

function printable(value) {
  if (typeof value === 'string') return value;
  return JSON.stringify(value, null, 2).slice(0, 3500);
}

module.exports = {
  commands: ['epai', 'eliteai', 'epytsearch', 'ytfind', 'epcurrency', 'convertcurrency', 'eplyrics', 'lyricsapi', 'epgithub', 'githubinfo'],
  async run({ bot, message, command, args, text }) {
    try {
      let result;
      if (['epai', 'eliteai'].includes(command)) {
        if (!text) return bot.sendMessage(message.chat, { text: 'Usage: .epai <prompt>' }, { quoted: message });
        result = await api.chat(text);
      } else if (['epytsearch', 'ytfind'].includes(command)) {
        if (!text) return bot.sendMessage(message.chat, { text: 'Usage: .epytsearch <query>' }, { quoted: message });
        result = await api.youtubeSearch(text);
      } else if (['epcurrency', 'convertcurrency'].includes(command)) {
        if (args[0]?.toLowerCase() === 'list') {
          result = await api.currencyList();
        } else {
          if (args.length < 3) return bot.sendMessage(message.chat, { text: 'Usage: .epcurrency <amount> <from> <to>\nExample: .epcurrency 100 USD ZAR\nUse .epcurrency list for supported currencies.' }, { quoted: message });
          result = await api.convertCurrency(args[0], args[1], args[2]);
        }
      } else if (['eplyrics', 'lyricsapi'].includes(command)) {
        if (!text) return bot.sendMessage(message.chat, { text: 'Usage: .eplyrics <song or artist>' }, { quoted: message });
        result = await api.lyrics(text);
      } else if (['epgithub', 'githubinfo'].includes(command)) {
        if (!text) return bot.sendMessage(message.chat, { text: 'Usage: .epgithub <username>' }, { quoted: message });
        result = await api.githubUser(text);
      }
      return bot.sendMessage(message.chat, { text: printable(result) }, { quoted: message });
    } catch (error) {
      console.error('[Plugin: EliteProTech]', error.message);
      return bot.sendMessage(message.chat, { text: 'This API is temporarily unavailable. Please try again later.' }, { quoted: message });
    }
  }
};
