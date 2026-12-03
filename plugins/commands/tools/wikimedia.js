// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["wikimedia"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon('Enter Query Title');
    
      await XliconStickWait();
      let { wikimedia } = require('../lib/scraper');
      let anumedia = await wikimedia(text);
      let result = anumedia[Math.floor(Math.random() * anumedia.length)];
    
      // Formatting the reply message
      const replyMessage = `Hi ${m.pushName}\n\n`
          + `🔎 *Title:* ${result.title}\n`
          + `🌐 *Source:* ${result.source}\n`
          + `📸 *Media URL:* ${result.image}`;
    
      // Sending the response directly with image and text
      await XliconBotInc.sendMessage(m.chat, {
          image: { url: result.image },
          caption: replyMessage,
          mentions: [m.sender]
      });
    
    }
    
  }
}

module.exports = { commands, handler };
