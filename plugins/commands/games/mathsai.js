// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["mathsai"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon(`*• Example:* ${prefix + command} what is your name`);
      
      try {
        // Fetch data from the Maths AI API
        let gpt = await (await fetch(`${global.api}ai/math?apikey=${global.id}&prompt=${text}`)).json();
    
        // Prepare the message with the response
        const reply = `🔥 *Maths AI Response* 🔥\n\n🧮 *Result:* ${gpt.result}\n\n📝 *Your Request:* ${text}`;
    
        // Image URL to use
        const imageUrl = 'https://i.ibb.co/xz5JwB6/Xlicon-Pic.jpg';
    
        // Send the message with the image URL and the reply text
        await XliconBotInc.sendMessage(m.chat, {
          image: { url: imageUrl },
          caption: reply,
          mentions: [m.sender]
        });
    
      } catch (e) {
        console.error('Error:', e);
        return replygcxlicon("❗ *Error occurred while processing the math query.*");
      }
    }
    
  }
}

module.exports = { commands, handler };
