// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["gimage","googleimg","imggoogle"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon(`*• Example:* ${prefix + command} a girl 👧`);
    await XliconStickWait()
      try {
          // List of new API URLs
          const apiUrls = [
              'https://aemt.uk.to/googleimage?query=',
              'https://meitang.xyz/googleimage?query=',
              'https://btch.us.kg/googleimage?query=',
              'https://api.tioo.eu.org/googleimage?query=',
              'https://api.tioprm.eu.org/googleimage?query='
          ];
    
          // Randomly select an API URL
          const apiUrl = apiUrls[Math.floor(Math.random() * apiUrls.length)] + encodeURIComponent(text);
    
          // Fetch the image from the selected API
          let response = await fetch(apiUrl);
    
          // Check if the response is okay
          if (!response.ok) {
              return replygcxlicon('❌ *Failed to fetch the image.* Please try again. 🔄');
          }
    
          // Get the image URL from the response
          let data = await response.json();
    
          if (!data.result || data.result.length === 0) {
              return replygcxlicon('❌ *No images found.* Please try again with a different search term. 🔄');
          }
    
          // Select a random image from the result
          let imageUrl = data.result[Math.floor(Math.random() * data.result.length)];
    
          // Send the image with a caption
          await XliconBotInc.sendMessage(m.chat, {
              image: { url: imageUrl },
              caption: `🌟 *Google Image Search* 🌟\n\n_*Here is the result for: ${text}*_ 📸✨`
          }, { quoted: m });
    
      } catch (e) {
          console.error(e);
          return replygcxlicon('❗ *Error fetching the image.* Please try again. ⚠️');
      }
    }
    
  }
}

module.exports = { commands, handler };
