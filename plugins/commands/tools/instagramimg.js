// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["instagramimg","instaimg","igimage","igimg"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) {
        return replygcxlicon('❗ *You need to provide the URL of an Instagram post.*');
      }
    
      try {
        XliconStickWait();
    
        // New API URL for Instagram image download
        const apiUrl = `https://bk9.fun/download/instagram2?url=${encodeURIComponent(text)}`;
        const res = await fetch(apiUrl);
        const api_response = await res.json();
    
        // Validate API response
        if (!api_response || !api_response.status || !api_response.BK9 || api_response.BK9.length === 0) {
          return replygcxlicon('❌ *No media found or invalid response from the API.*');
        }
    
        // Extract image URLs from the response
        const imageLinks = api_response.BK9.map(item => item.url);
        const cap = '*🎉 Thank you for using xlicon v4!*'; // Optional caption for the images
    
        // Loop through each image and send them
        for (const imageUrl of imageLinks) {
          await XliconBotInc.sendMessage(m.chat, {
            image: { url: imageUrl },
            caption: cap
          }, { quoted: m });
        }
    
      } catch (error) {
        // Handle fetch or processing errors
        return replygcxlicon(`⚠️ *An error occurred:* ${error.message}`);
      }
    }
    
  }
}

module.exports = { commands, handler };
