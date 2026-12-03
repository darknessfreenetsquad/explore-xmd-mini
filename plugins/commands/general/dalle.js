// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["dalle"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon(`🎤 *• Example:* ${prefix + command} a girl singing in public 🎶`);
    
      try {
          const apiUrls = [
              'https://aemt.uk.to/dalle?text=',
              'https://meitang.xyz/dalle?text=',
              'https://btch.us.kg/dalle?text=',
              'https://api.tioo.eu.org/dalle?text=',
              'https://api.tioprm.eu.org/dalle?text='
          ];
          const randomApiUrl = apiUrls[Math.floor(Math.random() * apiUrls.length)];
          let response = await fetch(randomApiUrl + encodeURIComponent(text));
    
          if (!response.ok) return replygcxlicon('❌ Failed to fetch the image. Please try again.');
    
          let gptImageUrl = await response.json();
    
          if (!gptImageUrl || !gptImageUrl.url) return replygcxlicon('❌ No image found. Please try again with a different prompt.');
    
          await XliconBotInc.sendMessage(m.chat, {
              image: { url: gptImageUrl.url },
              caption: `> Dalle 🌟 \n\n _*Here is the result of: ${text} ✨*_`
          }, { quoted: m });
    
      } catch (e) {
          console.error(e);
          return replygcxlicon("`*Error*`");
      }
    }
    
  }
}

module.exports = { commands, handler };
