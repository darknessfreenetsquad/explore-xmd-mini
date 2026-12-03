// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["is"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    if (!text) return replygcxlicon(`❓ Ask a question\n\nExample: ${prefix + command} Is she a virgin?`);
    
    let apa = [`✅ Yes`, `❌ No`, `🤔 It Could Be`, `✔️ That's right`];
    let kah = apa[Math.floor(Math.random() * apa.length)];
    
    let jawab = `*Is ${text}*\nAnswer: ${kah} 😎`;
    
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
