// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["ytv"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) {
        return replygcxlicon(`❌ *Example:* ${prefix + command} youtube_url`);
      }
      if (!text.includes('youtu')) {
        return replygcxlicon('⚠️ *The URL does not contain results from YouTube!*');
      }
    
      await XliconStickWait(); // Show loading indicator
    
      try {
        // Fetch video details from the updated API
        const response = await axios.get(`https://btch.us.kg/download/ytdl?url=${encodeURIComponent(text)}`);
        const data = response.data;
    
        if (!data.status || !data.result) {
          return replygcxlicon('⚠️ *Error fetching video from the URL.*');
        }
    
        // Extract video details
        const videoDetails = data.result;
        const videoTitle = videoDetails.title;
        const videoLink = videoDetails.url;
        const videoThumbnail = videoDetails.thumbnail || ''; // Optional: thumbnail if provided in API response
        const videoDuration = videoDetails.duration;
        const videoViews = videoDetails.views;
        const videoChannel = videoDetails.channel;
    
        // Create a caption with video details
        const caption = `*_DOWNLOADED BY 𝙀𝙓𝙋𝙇𝙊𝙍𝙀 𝙈𝘿_*\n\n` +
          `🎬 *Title*: _${videoTitle}_\n` +
          `🔗 *YouTube URL*: _${videoLink}_\n` +
          `⏳ *Duration*: _${videoDuration}_\n` +
          `👀 *Views*: _${videoViews}_\n` +
          `📺 *Channel*: _${videoChannel}_\n` +
          `✨ *Enjoy your video!* 🎥\n🔥 *© 𝙍𝙀𝘿𝘿𝙍𝘼𝙂𝙊𝙉-𝘿𝙁𝙎* 💻`;
    
        // Send the video to the chat
        await XliconBotInc.sendMessage(m.chat, {
          video: { url: videoDetails.mp4 },
          caption: caption,
          thumbnail: videoThumbnail ? { url: videoThumbnail } : undefined
        }, { quoted: m });
    
      } catch (error) {
        console.error('Error in ytv2 command:', error);
        replygcxlicon('⚠️ *An error occurred while processing the video.*');
      }
    }
    
  }
}

module.exports = { commands, handler };
