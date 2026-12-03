// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["fact"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      try {
          // Fetch a random fact from the API
          const { data } = await axios.get(`https://nekos.life/api/v2/fact`);
          
          // Define the fact text with the theme emoji
          let factText = `${themeemoji} *Fact:* ${data.fact}\n`;
    
          // Image URL to use
          const imageUrl = 'https://i.ibb.co/xz5JwB6/Xlicon-Pic.jpg';
    
        
          // Send the message with the image and caption
          await XliconBotInc.sendMessage(m.chat, {
              image: { url: imageUrl },
              caption: factText,
              footer: global.footer
          });
      } catch (error) {
          console.error('Error fetching fact:', error);
          await XliconBotInc.sendText(m.chat, "An error occurred while fetching the fact. Please try again.");
      }
    }
    
  }
}

module.exports = { commands, handler };
