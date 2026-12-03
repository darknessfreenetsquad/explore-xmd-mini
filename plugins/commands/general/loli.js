// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["loli"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      let baseUrl = 'https://weeb-api.vercel.app/';
      const response = await fetch(baseUrl + 'loli');  // Replace with 'loli' command
      const imageBuffer = await response.buffer();  // Get image buffer
    
      // Send the image with a simple message
      await XliconBotInc.sendMessage(m.chat, {
          image: imageBuffer,
          caption: `Hi ${m.pushName} 👋\n_*Here is the result of loli 🍭*_`
      }, { quoted: m });
    }
    
  }
}

module.exports = { commands, handler };
