// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["tiktokgirl"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      await XliconStickWait();  // Indicate that the bot is processing the request
    
      try {
          // Load the list of TikTok videos from the JSON file
          var asupan = JSON.parse(fs.readFileSync('./src/media/tiktokvids/tiktokgirl.json'));
          
          // Select a random TikTok video from the list
          var hasil = pickRandom(asupan);
    
          // Send the video directly with a caption
          const caption = `👋 Hi ${m.pushName}\n_*Here is the result of: ${command}*_ 🎉`;
    
    
          await XliconBotInc.sendMessage(m.chat, {
              video: { url: hasil.url },
              caption: caption,
              mimetype: 'video/mp4', // Specify the MIME type
          }, { quoted: m });
    
      } catch (error) {
          // Handle errors gracefully and send a message to the user
          console.error('Error in tiktokgirl command:', error.message);  // Log specific error message
          replygcxlicon('⚠️ An error occurred while fetching the TikTok video. Please try again later.');
      }
    }
    
  }
}

module.exports = { commands, handler };
