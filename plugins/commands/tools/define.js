// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["define"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!q) return replygcxlicon(`❓ What would you like to define?`);
       try {
           const targetFine = await axios.get(`http://api.urbandictionary.com/v0/define?term=${q}`);
           if (!targetFine || !targetFine.data.list.length) return replygcxlicon('No definition found.');
    
           const definition = targetFine.data.list[0].definition.replace(/\[|\]/g, "");
           const example = targetFine.data.list[0].example.replace(/\[|\]/g, "");
           const reply = `
    📖 *Word:* ${q}
    💬 *Definition:* ${definition}
    ✍️ *Example:* ${example}`;
    
           // Image URL to use
           const imageUrl = 'https://i.ibb.co/xz5JwB6/Xlicon-Pic.jpg';
    
    
           // Send the message with the image and the reply text
           await XliconBotInc.sendMessage(m.chat, {
               image: { url: imageUrl },
               caption: reply,
               mentions: [m.sender]
           });
       } catch (err) {
           console.error('Error:', err);
           replygcxlicon(`*${q}* isn't a valid text.`);
       }
    }
    
  }
}

module.exports = { commands, handler };
