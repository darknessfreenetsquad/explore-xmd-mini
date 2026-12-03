// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["how"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    if (!text) return replygcxlicon(`❓ Ask a question\n\nExample: ${prefix + command} to date a girl?`);
    
    let gimana = [`🤔 Ummm...`, `😅 It’s Difficult Bro`, `🚫 Sorry, the bot can’t answer`, `🔍 Try searching on Google`, `😱 Holy cow! Really?`, `😴 I’m too dizzy to answer`, `🙁 Oh, I see :(`, `⏳ Be patient, boss`, `🙄 Really, dude?`];
    let kah = gimana[Math.floor(Math.random() * gimana.length)];
    let jawab = `*How ${text}* ❓\nAnswer: ${kah} 🤔`;
    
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
