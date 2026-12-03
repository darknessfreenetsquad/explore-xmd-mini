// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["stablediffusion"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon(`🎨 *• Example:* ${prefix + command} school boy 👦`);
    
      try {
          const apiUrls = [
              'https://aemt.uk.to/stablediffusion?text=',
              'https://meitang.xyz/stablediffusion?text=',
              'https://btch.us.kg/stablediffusion?text=',
              'https://api.tioo.eu.org/stablediffusion?text=',
              'https://api.tioprm.eu.org/stablediffusion?text='
          ];
          const randomApiUrl = apiUrls[Math.floor(Math.random() * apiUrls.length)];
          const timeout = new Promise((_, reject) =>
              setTimeout(() => reject(new Error('⏳ Request timeout')), 15000)
          );
    
          let response = await Promise.race([
              fetch(randomApiUrl + encodeURIComponent(text)),
              timeout
          ]);
    
          if (!response.ok) return replygcxlicon('❌ *Failed to fetch the image.* Please try again. 🔄');
    
          let imageUrl = await response.json();
    
          if (!imageUrl || !imageUrl.url) return replygcxlicon('❌ *No image found.* Please try again with a different prompt. 🔄');
    
          await XliconBotInc.sendMessage(m.chat, {
              image: { url: imageUrl.url },
              caption: `✨ *Stable Diffusion* ✨\n\n🖼️ _*Here is the result of: ${text}*_ 🖌️`
          }, { quoted: m });
    
      } catch (e) {
          console.error(e);
          return replygcxlicon(`❗ *Error:* ${e.message} ⚠️`);
      }
    }
    
  }
}

module.exports = { commands, handler };
