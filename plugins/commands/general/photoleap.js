// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["photoleap"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        if (!text) return replygcxlicon(`🌊 *Example:* ${prefix + command} blue sea`);
    
        const currentTime = Date.now();
        if (currentTime - (global.lastUsedPhotoleap || 0) < 10000) {
            return replygcxlicon("⏳ Cooldown 10 seconds, try again later");
        }
        global.lastUsedPhotoleap = currentTime;
    
        try {
            let gpt = await (await fetch(`https://tti.photoleapapp.com/api/v1/generate?prompt=${encodeURIComponent(text)}`)).json();
    
            if (!gpt.result_url) return replygcxlicon('❌ *No image found.* Please try again with a different prompt. 🔄');
    
            const reply = `✨ *Photo Leap AI* ✨\n\n🖼️ _*Here is the result of: ${text}*_ 📷`;
    
            await XliconBotInc.sendMessage(m.chat, {
                image: { url: gpt.result_url },
                caption: reply,
                mentions: [m.sender]
            });
    
        } catch (e) {
            console.error(e);
            return replygcxlicon(`❗ *Error:* ${e.message} ⚠️`);
        }
    }
    
  }
}

module.exports = { commands, handler };
