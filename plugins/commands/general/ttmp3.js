// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["ttmp3","tiktokmp3","ttaudio","tiktokaudio"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon(`Example: ${prefix + command} url_tiktok`)
      if (!text.includes('tiktok.com')) return replygcxlicon('Url Tidak Mengandung Result Dari Tiktok!')
      const hasil = await tiktokDl(text);
      XliconStickWait()
      await XliconBotInc.sendMessage(m.chat, {
        audio: { url: hasil.music_info.url },
        mimetype: 'audio/mpeg',
        contextInfo: {
          externalAdReply: {
            title: 'TikTok • ' + hasil.author.nickname,
            body: hasil.stats.likes + ' suka, ' + hasil.stats.comment + ' komentar. ' + hasil.title,
            previewType: 'PHOTO',
            thumbnailUrl: hasil.cover,
            mediaType: 1,
            renderLargerThumbnail: true,
            sourceUrl: text
          }
        }
      }, { quoted: m });
    }
    
  }
}

module.exports = { commands, handler };
