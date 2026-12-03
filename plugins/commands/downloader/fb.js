// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["fb","facebook","facebookvid"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
          if (!text) {
            return replygcxlicon(`📌 Please provide a Facebook video link.\n\nExample:\n*${prefix + command}* https://www.facebook.com/share/v/HVm2yjse1usgfF4T`);
          }
        
          try {
            XliconStickWait();
            // Fetch video data from the API
            const response = await fetch(`https://bk9.fun/download/videodownloader?input=${encodeURIComponent(text)}`);
            const data = await response.json();
        
            if (!data || !data.status || !data.video || !data.video.videoInfo || data.video.videoInfo.length === 0) {
              return replygcxlicon('❌ No video found or invalid response from API.');
            }
        
            // Prefer HD video, fallback to SD
            const video = data.video.videoInfo.find(v => v.quality.toLowerCase().includes('hd')) ||
                          data.video.videoInfo.find(v => v.quality.toLowerCase().includes('sd'));
        
            if (!video) {
              return replygcxlicon('❌ No HD or SD video found.');
            }
        
            const caption = `
     🎥 *Facebook Video Download* 🎥
        
    📺 *Info*: ${data.video.info || "Not provided"}
    ⏳ *Duration*: ${data.video.duration || "Unknown"}
    📹 *Quality*: ${video.quality}
    💾 *Format*: ${video.format}
    ✨ *Enjoy your video!* 🎥\n🔥 *© 𝙍𝙀𝘿𝘿𝙍𝘼𝙂𝙊𝙉-𝘿𝙁𝙎* 💻
    
        `.trim();
        
            // Send the video with the caption
            await XliconBotInc.sendMessage(m.chat, {
              video: { url: video.downloadLink },
              caption,
            }, { quoted: m });
        
          } catch (error) {
            console.error(error);
            return replygcxlicon('❌ An error occurred while processing your request. Please try again later.');
          }
        }
        
  }
}

module.exports = { commands, handler };
