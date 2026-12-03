// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["darky"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        if (!text) return replygcxlicon(`*• Example:* ${prefix + command} write me a simple code of python`);
    
        try {
            let response = await (await fetch(`https://evlgpt.onrender.com/egpt?prompt=${encodeURIComponent(text)}`)).json();
    
            let message = response.message.replace(/GURUGPT V1/g, 'XLICON V4');
    
            const reply = `🔥 *𝙀𝙓𝙋𝙇𝙊𝙍𝙀 𝙈𝘿 AI Response* 🔥\n\n💡 *Result:* ${message}\n\n📝 *Your Request:* ${text}`;
    
            await XliconBotInc.sendMessage(m.chat, {
                image: { url: 'https://i.ibb.co/xz5JwB6/Xlicon-Pic.jpg' },
                caption: reply,
                mentions: [m.sender]
            });
    
        } catch (e) {
            console.error('Error:', e);
            return replygcxlicon("❗ *Error*");
        }
    }
    
  }
}

module.exports = { commands, handler };
