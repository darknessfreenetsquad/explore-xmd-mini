// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["tiktokpanrika"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      await XliconStickWait();  // Indicate that the bot is processing the request
    
      try {
          var rikagusriani = JSON.parse(fs.readFileSync('./src/media/tiktokvids/panrika.json'));
          var hasil = pickRandom(rikagusriani);
    
          // Prepare and send the video with caption
          const caption = `👋 Hi ${m.pushName}\n_*Here is the result of: ${command}*_ 🎉`;
    
    
          await XliconBotInc.sendMessage(m.chat, {
              video: { url: hasil.url },
              caption: caption,
              mimetype: 'video/mp4', // Specify the MIME type
          }, { quoted: m });
    
      } catch (error) {
          console.error('Error in tiktokpanrika command:', error.message);
          replygcxlicon('⚠️ An error occurred while fetching the TikTok video. Please try again later.');
      }
    }
    
  }
}

module.exports = { commands, handler };
