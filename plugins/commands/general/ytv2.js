// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["ytv2"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      try {
        if (args.length < 1 || !isUrl(text)) {
          return replygcxlicon(`❌ *Where is the link?* \n\nExample: ${prefix + command} https://youtube.com/watch?v=PtFMh6Tccag`);
        }
    
        await XliconStickWait(); // Show loading indicator
    
        // API endpoint with the provided YouTube URL
        const apiUrl = `https://api.siputzx.my.id/api/d/ytmp4?url=${encodeURIComponent(text)}`;
    
        const response = await fetch(apiUrl);
    
        if (!response.ok) {
          throw new Error("❌ *Failed to fetch from API.*");
        }
    
        const apiResponse = await response.json();
    
        if (!apiResponse.status || !apiResponse.data || !apiResponse.data.dl) {
          throw new Error("❌ *Failed to retrieve video from API response.*");
        }
    
        // Extract video details from API response
        const { title, dl: videoUrl } = apiResponse.data;
    
        // Create a caption
        const caption = `🎬 *Downloaded by 𝙀𝙓𝙋𝙇𝙊𝙍𝙀 𝙈𝘿*\n\n` +
          `🎥 *Title*: _${title}_\n` +
          `✨ *Enjoy your video!* 🎉\n🔥 *© 𝙍𝙀𝘿𝘿𝙍𝘼𝙂𝙊𝙉-𝘿𝙁𝙎* 💻`;
    
        // Send the video
        await XliconBotInc.sendMessage(m.chat, {
          video: { url: videoUrl },
          caption: caption,
        }, { quoted: m });
    
      } catch (error) {
        console.error('Error in ytv2 command:', error);
        replygcxlicon("❌ *An error occurred while processing your request.* Please try again later.");
      }
    }
    
  }
}

module.exports = { commands, handler };
