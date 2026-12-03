// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["travel-assistant"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon(`✈️ *Example:* ${prefix + command} how can I visit the Taj Mahal 🏰`);
      try {
        let gpt = await (await fetch(`https://itzpire.com/ai/copilot2trip?q=${text}`)).json();
        if (gpt.status === "error") {
          return replygcxlicon(`❌ *Error:* ${gpt.message}`);
        }
        const reply = `🌍 *Travel Assistant AI* 🌍\n\n🗺️ *Your Request:* ${text}\n\n💬 *Response:* ${gpt.result}`;
        const imageUrl = 'https://i.ibb.co/xz5JwB6/Xlicon-Pic.jpg';
    
        await XliconBotInc.sendMessage(m.chat, {
          image: { url: imageUrl },
          caption: reply,
          mentions: [m.sender]
        });
      } catch (e) {
        console.error('Error:', e);
        return replygcxlicon("⚠️ *Error* ⚠️");
      }
    }
    
  }
}

module.exports = { commands, handler };
