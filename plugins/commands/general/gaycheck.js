// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["gaycheck","awesomecheck","cutecheck","lesbicheck","lesbiancheck","hornycheck","prettycheck","lovelycheck","uglycheck","handsomecheck"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        // Ensure someone is tagged
        if (!m.mentionedJid || m.mentionedJid.length === 0) {
            return replygcxlicon(`Please mention someone to check! Example: ${prefix + command} @reddragon-dfs`);
        }
    
        // Generate a random percentage
        const gan = Array.from({ length: 100 }, (_, i) => i + 1);
        const teng = gan[Math.floor(Math.random() * gan.length)];
    
        // Get the first mentioned user
        let xliconshimts = m.mentionedJid[0];
    
        // Create the message text
        const messageText = `
    *${command.replace('check', ' Check')}* 🌟
    
    👤 Name: *@${xliconshimts.split('@')[0]}*
    📊 Score: *${teng}%*
    `.trim();
    
        // Image URL to use (this can be customized)
        const imageUrl = 'https://i.ibb.co/xz5JwB6/Xlicon-Pic.jpg';
    
        try {
            // Send the message with the image URL
            await XliconBotInc.sendMessage(m.chat, {
                image: { url: imageUrl }, // Directly use the URL for the image
                caption: messageText, // Custom message with check result and mentioned user
                mentions: [xliconshimts] // Mentions the mentioned user
            });
        } catch (error) {
            console.error('Error sending image:', error);
            replygcxlicon('Failed to send image. Please try again later.');
        }
    }
    
  }
}

module.exports = { commands, handler };
