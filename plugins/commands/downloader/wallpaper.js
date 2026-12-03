// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["wallpaper"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon('Enter Query Title');
    
      await XliconStickWait();
      let { wallpaper } = require('../lib/scraper');
      anuwallpep = await wallpaper(text);
      let result = anuwallpep[Math.floor(Math.random() * anuwallpep.length)];
    
      const reply = `Hi ${m.pushName}\n_*Here is the result of ${text}*_\n\n`
          + `🌟 *Title:* ${result.title}\n`
          + `📁 *Category:* ${result.type}\n`
          + `📄 *Detail:* ${result.source}\n`
          + `🔗 *Media URL:* ${result.image[2] || result.image[1] || result.image[0]}`;
    
      await XliconBotInc.sendMessage(m.chat, {
          image: { url: result.image[0] },
          caption: reply,
          mentions: [m.sender]
      });
    }
    
  }
}

module.exports = { commands, handler };
