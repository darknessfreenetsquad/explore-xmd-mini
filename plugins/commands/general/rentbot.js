// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["rentbot"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    const imageUrl = 'https://i.ibb.co/xz5JwB6/Xlicon-Pic.jpg'; // Replace with your desired image URL
    
        // Message text with emojis
        const messageText = `Type ${prefix}owner and chat him 💬👑`;
    
        // Send the message with the image and the text
        await XliconBotInc.sendMessage(m.chat, {
            image: { url: imageUrl }, // Directly use the URL for the image
            caption: messageText, // The custom message with emojis
        });
        
  }
}

module.exports = { commands, handler };
