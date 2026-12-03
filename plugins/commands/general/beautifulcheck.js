// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["beautifulcheck"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        // Ensure someone is tagged
        if (!m.mentionedJid || m.mentionedJid.length === 0) {
            return replygcxlicon(`Please tag someone! Example: ${prefix + command} @reddragon-dfs`);
        }
    
        // Generate a random percentage
        const percentage = Math.floor(Math.random() * 101); // Random number between 0 and 100
    
        // Get the first mentioned user
        const mentionedUser = m.mentionedJid[0];
        const username = mentionedUser.split('@')[0];
    
        // Create the response message
        const messageText = `
    *Beautiful Check* 🌸
    
    👤 Name: *@${username}*
    📊 Score: *${percentage}%*
        `.trim();
    
        // Image URL to use (this can be customized)
        const imageUrl = 'https://i.ibb.co/xz5JwB6/Xlicon-Pic.jpg'; // Replace with your desired image URL
    
        try {
            // Send the message with the image and mentions
            await XliconBotInc.sendMessage(m.chat, {
                image: { url: imageUrl }, // Directly use the URL for the image
                caption: messageText, // Custom message with check result and mentioned user
                mentions: [mentionedUser] // Mentions the mentioned user
            });
        } catch (error) {
            console.error('Error sending image:', error);
            replygcxlicon('Failed to send image. Please try again later.');
        }
    }
    
  }
}

module.exports = { commands, handler };
