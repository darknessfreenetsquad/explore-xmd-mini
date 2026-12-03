// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["ytplay","ytsong"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon(`Example: ${prefix + command} anime whatsapp status`);
      try {
          const xeonplaymp3 = require('../lib/ytdl');
          const yts = require("youtube-yts");
          const search = await yts(text);
          const anup3k = search.videos[0];
          const pl = await xeonplaymp3.mp3(anup3k.url);
    
          await XliconBotInc.sendMessage(m.chat, {
              audio: fs.readFileSync(pl.path),
              fileName: `${anup3k.title}.mp3`,
              mimetype: 'audio/mp4',
              ptt: true,
              contextInfo: {
                  externalAdReply: {
                      title: anup3k.title,
                      body: botname,
                      thumbnailUrl: pl.meta.image,
                      sourceUrl: anup3k.url,
                      mediaType: 2,
                      renderLargerThumbnail: true
                  }
              }
          }, { quoted: m });
    
          await fs.unlinkSync(pl.path);
      } catch (err) {
          console.error('Error processing play/song command:', err);
          replygcxlicon(`Music not found.`);
      }
    }
    
  }
}

module.exports = { commands, handler };
