'use strict';

const { megaupInfo } = require('../../lib/omegatech');

module.exports = {
  commands: ['megaupinfo', 'megainfo'],
  async run({ bot, message, text }) {
    if (!text) {
      return bot.sendMessage(message.chat, { text: 'Usage: .megaupinfo <megaup.net URL>' }, { quoted: message });
    }
    try {
      const result = await megaupInfo(text);
      const data = result.data || {};
      return bot.sendMessage(message.chat, {
        text: 'MegaUp metadata\n\nFile: ' + (data.filename || 'Unknown') +
          '\nSize: ' + (data.size || 'Unknown') +
          '\nPage: ' + (data.pageUrl || text) +
          '\n\nDownload is not enabled because the provider download URL returned a Cloudflare challenge.'
      }, { quoted: message });
    } catch (error) {
      console.error('[Plugin: MegaUp]', error.message);
      return bot.sendMessage(message.chat, { text: 'MegaUp metadata is temporarily unavailable or the URL is invalid.' }, { quoted: message });
    }
  }
};
