// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["lexica"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        if (!text) return replygcxlicon(`📸 *• Example:* ${prefix + command} a cat 🐱`);
    
        try {
            const timeout = new Promise((_, reject) =>
                setTimeout(() => reject(new Error('⏳ Request timeout')), 15000)
            );
    
            let response = await Promise.race([
                fetch(`https://api.maher-zubair.xyz/ai/lexica?apikey=${global.id}&prompt=${encodeURIComponent(text)}`),
                timeout
            ]);
    
            if (!response.ok) return replygcxlicon('❌ *Failed to fetch the image.* Please try again. 🔄');
    
            let data = await response.json();
    
            if (!data.result) return replygcxlicon('❌ *No image found.* Please try again with a different prompt. 🔄');
    
            await XliconBotInc.sendMessage(m.chat, {
                image: { url: data.result },
                caption: `✨ *Lexica AI* ✨\n\n🖼️ _*Here is the result of: ${text}*_ 🖌️`
            }, { quoted: m });
    
        } catch (e) {
            console.error(e);
            return replygcxlicon(`❗ *Error:* ${e.message} ⚠️`);
        }
    }
    
  }
}

module.exports = { commands, handler };
