// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["what"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    if (!text) return replygcxlicon(`❓ Ask a question\n\nExample: ${prefix + command} is your name?`);
    
    let lel = [`👩‍❤️‍👨 Ask Your GF`, `🤷‍♂️ I Don’t Know`, `👨‍👩‍👧 I Don’t Know, Ask Your Father`];
    let kah = lel[Math.floor(Math.random() * lel.length)];
    let jawab = `*What ${text}* ❓\nAnswer: ${kah} 🤔`;
    
    // Image URL to use
    const imageUrl = 'https://i.ibb.co/xz5JwB6/Xlicon-Pic.jpg';
    
    try {
        await XliconBotInc.sendMessage(m.chat, {
            image: { url: imageUrl },
            caption: jawab,
            mentions: [m.sender]
        });
    } catch (error) {
        console.error('Error fetching or sending image:', error);
        replygcxlicon('❗ Failed to send image. Please try again later.');
    }
    }
    
  }
}

module.exports = { commands, handler };
