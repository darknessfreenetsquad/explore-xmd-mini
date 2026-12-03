// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["waifu"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      let baseUrl = 'https://weeb-api.vercel.app/';
      const response = await fetch(baseUrl + 'waifu');  // Replace with 'waifu' command
      const imageBuffer = await response.buffer();  // Get image buffer
    
      // Send the image with a simple message
      await XliconBotInc.sendMessage(m.chat, {
          image: imageBuffer,
          caption: `Hi ${m.pushName} 👋\n_*Here is the result of waifu 💖*_`
      }, { quoted: m });
    }
    
  }
}

module.exports = { commands, handler };
