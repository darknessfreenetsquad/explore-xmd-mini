// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["pickupline"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      try {
          // Fetch the pickup line from the API
          let res = await fetch(`https://api.popcat.xyz/pickuplines`);
          if (!res.ok) {
              throw new Error(`API request failed with status ${res.status}`);
          }
          
          let json = await res.json();
          let pickupLine = `*Here's a pickup line for you 😘💖:*\n\n${json.pickupline} 😂❤️`;
    
          // Image URL to use
          const imageUrl = 'https://i.ibb.co/xz5JwB6/Xlicon-Pic.jpg';
    
         
          // Send the message with the image, caption, and footer
          await XliconBotInc.sendMessage(m.chat, {
              image: { url: imageUrl },
              caption: pickupLine,
              footer: global.footer
          });
      } catch (error) {
          console.error('Error in pickupline command:', error);
          replygcxlicon('Failed to fetch a pickup line. Please try again later.');
      }
    }
    
  }
}

module.exports = { commands, handler };
