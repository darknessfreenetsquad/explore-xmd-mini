// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["vietnamese"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      await XliconStickWait();  // Indicate that the bot is processing the request
    
      try {
          var notnot = JSON.parse(fs.readFileSync('./src/media/tiktokpics/vietnam.json'));
          var hasil = pickRandom(notnot);
    
          // Prepare and send the image with caption
          const caption = `Hi ${m.pushName} 👋\n_*Here is the result of: ${command}*_\n🇻🇳 Enjoy the Vietnamese TikTok pic! 🎋`;
    
          await XliconBotInc.sendMessage(m.chat, {
              image: { url: hasil.url },  // Send image instead of video
              caption: caption,
          }, { quoted: m });
    
      } catch (error) {
          console.error('Error in vietnamese command:', error.message);
          replygcxlicon('⚠️ An error occurred while fetching the TikTok image. Please try again later. 😓');
      }
    }
    
  }
}

module.exports = { commands, handler };
