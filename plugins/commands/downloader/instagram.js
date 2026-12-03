// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["instagram","insta","ig","igvideo","igvid"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) {
        return replygcxlicon('❗ *You need to provide the URL of an Instagram video.*');
      }
    
      try {
        XliconStickWait(); // Show loading indicator
    
        // New API URL for Instagram video download
        const apiUrl = `https://api.neastooid.xyz/api/downloader/igdl?url=${encodeURIComponent(text)}`;
        const res = await fetch(apiUrl);
        const api_response = await res.json();
    
        // Validate API response
        if (!api_response.success || !api_response.data || !api_response.data[0] || !api_response.data[0].url) {
          return replygcxlicon('❌ *No media found or invalid response from the API.*');
        }
    
        // Extract the video URL from the response
        const videoUrl = api_response.data[0].url;
        const thumbnail = api_response.data[0].thumbnail;
        
        // Caption for the video
        const cap = `✨ *Enjoy your video!* 🎥\n🔥 *© 𝙍𝙀𝘿𝘿𝙍𝘼𝙂𝙊𝙉-𝘿𝙁𝙎* 💻`;
    
        // Send the Instagram video message
        await XliconBotInc.sendMessage(m.chat, {
          video: { url: videoUrl },
          caption: cap,
          thumbnail: { url: thumbnail }, // Optionally include a thumbnail
        }, { quoted: m });
    
      } catch (error) {
        // Handle fetch or processing errors
        return replygcxlicon(`⚠️ *An error occurred:* ${error.message}`);
      }
    }
    
  }
}

module.exports = { commands, handler };
