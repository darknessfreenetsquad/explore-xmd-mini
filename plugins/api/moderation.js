'use strict';

const { detectText } = require('../../lib/omegatech');

module.exports = {
  commands: ['nsfwcheck', 'moderate', 'textcheck'],
  async run({ bot, message, text }) {
    if (!text) {
      return bot.sendMessage(message.chat, { text: 'Usage: .textcheck <text>\nChoose System Tools from the button menu to find this feature.' }, { quoted: message });
    }
    try {
      const result = await detectText(text);
      const data = result.data || {};
      const verdict = data.isClean ? 'CLEAN' : 'PROFANITY DETECTED';
      return bot.sendMessage(message.chat, {
        text: 'EXPLORE MD text check\n\nVerdict: ' + verdict +
          '\nProvider: ' + (data.provider || 'OmegaTech') +
          '\nMatches: ' + ((data.matches || []).join(', ') || 'none')
      }, { quoted: message });
    } catch (error) {
      console.error('[Plugin: text moderation]', error.message);
      return bot.sendMessage(message.chat, { text: 'Text moderation is temporarily unavailable.' }, { quoted: message });
    }
  }
};
