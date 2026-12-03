// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["rate"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    if (!text) return replygcxlicon(`❓ Example: ${prefix + command} my profile`);
    
    let ra = Array.from({ length: 100 }, (_, i) => i + 1); // Array of numbers from 1 to 100
    let kah = ra[Math.floor(Math.random() * ra.length)];
    let jawab = `*Rate ${text}* 💯\nAnswer: ${kah}% 🏆`;
    
    // Image URL to use
    const imageUrl = 'https://i.ibb.co/xz5JwB6/Xlicon-Pic.jpg';
    
    try {
    
        // Send the message with the image and the answer
        await XliconBotInc.sendMessage(m.chat, {
            image: { url: imageUrl },
            caption: jawab, // Custom message with the rating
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
