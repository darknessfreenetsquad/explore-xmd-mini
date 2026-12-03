// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["mangaimg"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon(`*• Example:* ${prefix + command} a manga character 🖼️`);
    
      await XliconStickWait();
    
      try {
          // Fetch the manga image from the API
          let apiUrl = `${global.api}ai/manga-diffusion?apikey=${global.id}&prompt=${encodeURIComponent(text)}`;
          let response = await fetch(apiUrl);
    
          // Check if the response is okay
          if (!response.ok) {
              return replygcxlicon('❌ Failed to fetch the image. Please try again.');
          }
    
          // Convert the response to a buffer
          const buffer = await response.buffer();
    
          // Prepare the message to send
          const caption = `> Manga Image 🎨\n\n_*Here is the result of: ${text} 🌟*_`;
    
          // Send the image and caption
          await XliconBotInc.sendMessage(m.chat, {
              image: { buffer },
              caption: caption
          }, { quoted: m });
    
          await XliconBotInc.sendMessage(m.chat, { react: { text: "☑️", key: m.key } });
    
      } catch (e) {
          console.error(e);
          await XliconBotInc.sendMessage(m.chat, { react: { text: "✖️", key: m.key } });
          return replygcxlicon("❗ Error fetching the image. Please try again.");
      }
    }
    
  }
}

module.exports = { commands, handler };
