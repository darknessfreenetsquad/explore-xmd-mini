// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["capcut","capcutdl"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) {
        return replygcxlicon(`❌ *Example:* ${prefix + command} capcut_video_url`);
      }
    
      await XliconStickWait(); // Show loading indicator
    
      try {
        // Fetch video details from the CapCut API
        const response = await axios.get(`https://bk9.fun/download/capcut?url=${encodeURIComponent(text)}`);
        const data = response.data;
    
        if (!data.status || !data.BK9) {
          return replygcxlicon('⚠️ *Error fetching CapCut video from the URL.*');
        }
    
        const videoDetails = data.BK9;
        const videoTitle = videoDetails.title;
        const videoDescription = videoDetails.description || 'No description available';
        const videoUsage = videoDetails.usage || '0';
        const videoThumbnail = videoDetails.thumbnail || '';
        const videoUrl = videoDetails.video;
    
        const caption = `*_DOWNLOADED BY 𝙀𝙓𝙋𝙇𝙊𝙍𝙀 𝙈𝘿_*\n\n` +
          `🎬 *Title*: _${videoTitle}_\n` +
          `📝 *Description*: _${videoDescription}_\n` +
          `✨ *Usage*: _${videoUsage}_\n` +
          `📺 *Watch Video*: _${text}_\n` +
          `✨ *Enjoy your video!* 🎥\n🔥 *© 𝙍𝙀𝘿𝘿𝙍𝘼𝙂𝙊𝙉-𝘿𝙁𝙎* 💻`;
    
        // Send the video from CapCut
        await XliconBotInc.sendMessage(m.chat, {
          video: { url: videoUrl },
          caption: caption,
          thumbnail: videoThumbnail ? { url: videoThumbnail } : undefined
        }, { quoted: m });
    
      } catch (error) {
        console.error('Error in capcutdl command:', error);
        replygcxlicon('⚠️ *An error occurred while processing the CapCut video.*');
      }
    }
    
  }
}

module.exports = { commands, handler };
