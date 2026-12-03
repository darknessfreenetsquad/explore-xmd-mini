// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["bing"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon(`*• Example:* ${prefix + command} hello`);
    
      // Define API URLs
      const apiUrls = [
        'https://aemt.uk.to/bingai?text=',
        'https://meitang.xyz/bingai?text=',
        'https://btch.us.kg/bingai?text=',
        'https://api.tioo.eu.org/bingai?text=',
        'https://api.tioprm.eu.org/bingai?text='
      ];
    
      try {
        // Choose a random API URL from the list
        const apiUrl = apiUrls[Math.floor(Math.random() * apiUrls.length)] + encodeURIComponent(text);
        
        // Fetch data from the selected API
        let response = await (await fetch(apiUrl)).json();
        
        // Prepare the response text with emojis
        const reply = `🔥 *𝙀𝙓𝙋𝙇𝙊𝙍𝙀 𝙈𝘿 AI Response* 🔥\n\n💬 *Response:* ${response.result}\n\n📝 *Your Request:* ${text}`;
    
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
        return replygcxlicon("❗ *Error*");
      }
    }
    
  }
}

module.exports = { commands, handler };
