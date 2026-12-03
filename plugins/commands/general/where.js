// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["where"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    if (!text) return replygcxlicon(`❓ Ask a question\n\nExample: ${prefix + command} is your name?`);
    
    let wherelol = [`🏞️ In the mountain`, `🌕 On Mars`, `🌙 On the moon`, `🌳 In the jungle`, `👩‍👧 I don’t know, ask your mom`, `🤷‍♂️ It could be somewhere`];
    let kah = wherelol[Math.floor(Math.random() * wherelol.length)];
    let jawab = `*Where ${text}* ❓\nAnswer: ${kah} 🤔`;
    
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
