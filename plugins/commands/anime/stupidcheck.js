// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["stupidcheck","uncleancheck","hotcheck","smartcheck","greatcheck","evilcheck","dogcheck","coolcheck","waifucheck"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        // Ensure someone is tagged
        if (!m.mentionedJid || m.mentionedJid.length === 0) {
            return replygcxlicon(`Please mention someone to check! Example: ${prefix + command} @reddragon-dfs`);
        }
    
        // Generate a random percentage
        const randomScore = Math.floor(Math.random() * 100) + 1;
    
        // Get the first mentioned user
        let mentionedUser = m.mentionedJid[0];
    
        // Create the message text
        const messageText = `
    *${command.replace('check', ' Check')}* 🌟
    
    👤 Name: *@${mentionedUser.split('@')[0]}*
    📊 Score: *${randomScore}%*
    `.trim();
    
        // Image URL to use
        const imageUrl = 'https://i.ibb.co/xz5JwB6/Xlicon-Pic.jpg';
    
        try {
            // Send the message with the image
            await XliconBotInc.sendMessage(m.chat, {
                image: { url: imageUrl },
                caption: messageText,
                mentions: [mentionedUser]
            });
        } catch (error) {
            console.error('Error sending image:', error);
            replygcxlicon('Failed to send image. Please try again later.');
        }
    }
    
  }
}

module.exports = { commands, handler };
