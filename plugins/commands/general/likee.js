// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["likee","likeedl"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) {
        return replygcxlicon(`❌ *Example:* ${prefix + command} likee_video_url`);
      }
    
      await XliconStickWait(); // Show loading indicator
    
      try {
        // Fetch video details from the Likee API
        const response = await axios.get(`https://bk9.fun/download/likee?url=${encodeURIComponent(text)}`);
        const data = response.data;
    
        if (!data.status || !data.BK9) {
          return replygcxlicon('⚠️ *Error fetching Likee video from the URL.*');
        }
    
        const videoDetails = data.BK9;
        const videoTitle = videoDetails.title;
        const videoThumbnail = videoDetails.thumbnail || '';
        const videoWithWatermark = videoDetails.withWatermark;
        const videoWithoutWatermark = videoDetails.withoutwatermark;
    
        const caption = `*_DOWNLOADED BY 𝙀𝙓𝙋𝙇𝙊𝙍𝙀 𝙈𝘿_*\n\n` +
          `🎬 *Title*: _${videoTitle}_\n` +
          `📺 *Watch Video*: _${text}_\n` +
          `✨ *Enjoy your video!* 🎥\n🔥 *© 𝙍𝙀𝘿𝘿𝙍𝘼𝙂𝙊𝙉-𝘿𝙁𝙎* 💻`;
    
        // Send the video (choose watermark-free or watermark version)
        await XliconBotInc.sendMessage(m.chat, {
          video: { url: videoWithoutWatermark },
          caption: caption,
          thumbnail: videoThumbnail ? { url: videoThumbnail } : undefined
        }, { quoted: m });
    
      } catch (error) {
        console.error('Error in likeedl command:', error);
        replygcxlicon('⚠️ *An error occurred while processing the Likee video.*');
      }
    }
    
  }
}

module.exports = { commands, handler };
