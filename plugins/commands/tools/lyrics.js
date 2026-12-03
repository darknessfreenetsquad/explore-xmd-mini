// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["lyrics"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
                    if (!text) return replygcxlicon(`What lyrics are you looking for? 🎶\nExample usage: ${prefix}lyrics Thunder`);
                  
                    await XliconStickWait();
                    const { lyrics, lyricsv2 } = require('@bochilteam/scraper');
                  
                    try {
                      const result = await lyricsv2(text).catch(async () => await lyrics(text));
                      const xliconlirik = `
                  🎵 *Title:* ${result.title}
                  🎤 *Author:* ${result.author}
                  🔗 *URL:* ${result.link}
                  
                  📝 *Lyrics:*
                  ${result.lyrics}
                  `.trim();
                  
                      // If there is an image URL in the result, we can send the lyrics with the image
                      if (result.thumbnail) {
                        await XliconBotInc.sendMessage(m.chat, { image: { url: result.thumbnail }, caption: xliconlirik }, { quoted: m });
                      } else {
                        replygcxlicon(xliconlirik);
                      }
                    } catch (error) {
                      console.error(error);
                      replygcxlicon(`Lyrics for "${text}" not found! 😞`);
                    }
                  }
                  
  }
}

module.exports = { commands, handler };
