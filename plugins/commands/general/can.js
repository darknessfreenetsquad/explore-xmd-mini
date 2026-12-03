// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["can"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon(`❓ Ask a question\n\nExample: ${prefix + command} Can I dance?`);
    
      let bisa = [`✅ Can`, `❌ Can't`, `🚫 Cannot`, `💯 Of Course You Can!!!`];
      let keh = bisa[Math.floor(Math.random() * bisa.length)];
    
      let jawab = `*Can ${text}*\nAnswer: ${keh} 🤩`;
    
      // Image URL to use
      const imageUrl = 'https://i.ibb.co/xz5JwB6/Xlicon-Pic.jpg';
    
      try {
          // Send the message with the image and the answer
          await XliconBotInc.sendMessage(m.chat, {
              image: { url: imageUrl },
              caption: jawab, // Custom message with the question and answer
              mentions: [m.sender] // Mentions the user who asked
          });
      } catch (error) {
          console.error('Error fetching or sending image:', error);
          replygcxlicon('❗ Failed to send image. Please try again later.');
      }
    }
    
  }
}

module.exports = { commands, handler };
