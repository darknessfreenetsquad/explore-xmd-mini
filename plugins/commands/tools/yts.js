// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["yts","ytsearch"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return await replygcxlicon(`*Example :* ${prefix + command} title`);
    await XliconStickWait()
      try {
          let yts = require("yt-search");
          let search = await yts(text);
          let videos = search.all;
          console.log(videos);
    
          if (!videos || videos.length === 0) {
              return await replygcxlicon('❌ No video found');
          }
    
          // Prepare the combined message for up to 10 videos
          let message = `*Search Results for: ${text}*\n\n`;
          const numVideos = Math.min(videos.length, 10);  // Send up to 10 videos, or fewer if there are less than 10
    
          for (let i = 0; i < numVideos; i++) {
              const video = videos[i];
              message += `\n📹 *Title:* _${video.title}_\n` +
                         `⏳ *Duration:* _${video.timestamp}_ _(${video.seconds} seconds)_\n` +
                         `🗓️ *Uploaded:* _${video.ago}_\n` +
                         `👀 *Views:* _${video.views.toLocaleString()}_ _views_\n` +
                         `👤 *Author:* _${video.author.name}_\n` +
                         `🔗 *URL:* ${video.url}\n`;
          }
    
          // Send the combined message with all the details
          await replygcxlicon(message);
    
      } catch (e) {
          console.error(e);
          await replygcxlicon('⚠️ Error: Something went wrong while fetching video details.');
      }
    }
    
  }
}

module.exports = { commands, handler };
