// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["wallpaper2"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon('🌍 *Enter Query Title for Wallpaper Search* 🔍');
    
      await XliconStickWait(); // Indicate that the bot is processing the request
    
      try {
          // List of API URLs to choose from
          const apiUrls = [
              'https://aemt.uk.to/googleimage?query=',
              'https://meitang.xyz/googleimage?query=',
              'https://btch.us.kg/googleimage?query=',
              'https://api.tioo.eu.org/googleimage?query=',
              'https://api.tioprm.eu.org/googleimage?query='
          ];
    
          // Randomly select an API URL
          const apiUrl = apiUrls[Math.floor(Math.random() * apiUrls.length)] + encodeURIComponent(text);
    
          // Fetch the wallpaper directly from the selected API
          let response = await fetch(apiUrl);
    
          // Check if the response is okay
          if (!response.ok) {
              return replygcxlicon('❌ *Failed to fetch the wallpaper.* Please try again. 🔄');
          }
    
          // Get the image URL directly from the response
          let wallpaperUrl = await response.json().then(data => data.result[0].url); // Assuming response structure includes a 'result' array
    
          // Send the wallpaper with a caption
          await XliconBotInc.sendMessage(m.chat, {
              image: { url: wallpaperUrl },
              caption: `🌟 *Wallpaper Search Results* 🌟\n\n_*Here is the wallpaper for: ${text}*_ 🖼️`
          }, { quoted: m });
    
      } catch (e) {
          console.error(e);
          return replygcxlicon("❗ *Error fetching the wallpaper.* Please try again. ⚠️");
      }
    }
    
  }
}

module.exports = { commands, handler };
