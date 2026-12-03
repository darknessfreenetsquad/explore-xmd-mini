// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["live-wallpaper"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      try {
        if (!text) return replygcxlicon(`Example: ${prefix + command} cat`);
    
        // Show loading indicator
        await XliconStickWait();
    
        // Make API request to fetch live wallpapers
        const axios = require('axios');
        const response = await axios.get(`https://xliconmd-live-wallpapers.vercel.app/api/search?q=${encodeURIComponent(text)}&page=1&limit=10`);
    
        const { wallpapers } = response.data;
    
        if (!wallpapers || wallpapers.length === 0) {
          return replygcxlicon('❌ No live wallpapers found for your search.');
        }
    
        // Select a random wallpaper from the results
        const wallpaper = wallpapers[Math.floor(Math.random() * wallpapers.length)];
    
        // Prepare message details
        const wallpaperDetails = `🖼️ *Title:* _${wallpaper.title}_\n` +
                                 `🔗 *Link:* _${wallpaper.url}_\n`;
    
        // Send the wallpaper thumbnail and details
        await XliconBotInc.sendMessage(m.chat, {
          image: { url: wallpaper.thumbnail },
          caption: wallpaperDetails
        }, { quoted: m });
    
        // Send the live wallpaper video
        await XliconBotInc.sendMessage(m.chat, {
          video: { url: wallpaper.video_url },
          caption: '🎥 Here is your live wallpaper!'
        }, { quoted: m });
    
      } catch (error) {
        console.error("Error in live-wallpaper command: ", error);
        replygcxlicon("⚠️ An error occurred while processing your request.");
      }
    }
    
  }
}

module.exports = { commands, handler };
