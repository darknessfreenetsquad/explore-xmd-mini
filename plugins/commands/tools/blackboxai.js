// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["blackboxai"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon(`⚡ *Example:* ${prefix + command} write a program to delete a file 📝`);
      try {
        let gpt = await (await fetch(`https://itzpire.com/ai/blackbox-ai?q=${text}`)).json();
        const reply = `🔥 *Blackbox AI Response* 🔥\n\n💡 *Result:* ${gpt.result}\n\n📝 *Your Request:* ${text}`;
        const imageUrl = 'https://i.ibb.co/xz5JwB6/Xlicon-Pic.jpg';
    
        await XliconBotInc.sendMessage(m.chat, {
          image: { url: imageUrl },
          caption: reply,
          mentions: [m.sender]
        });
      } catch (e) {
        console.error('Error:', e);
        return replygcxlicon(`❗ *Error:* ${e.message} ⚠️`);
      }
    }
    
  }
}

module.exports = { commands, handler };
