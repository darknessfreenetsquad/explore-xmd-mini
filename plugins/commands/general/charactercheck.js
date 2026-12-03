// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["charactercheck"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            if (!m.mentionedJid || m.mentionedJid.length === 0) {
                return replygcxlicon(`Please tag someone! Example: ${prefix + command} @reddragon-dfs`);
            }
        
            const traits = [
                'Compassionate', 
                'Generous', 
                'Grumpy', 
                'Forgiving', 
                'Obedient', 
                'Good', 
                'Simp', 
                'Kind-Hearted', 
                'Patient', 
                'UwU', 
                'Top, anyway', 
                'Helpful'
            ];
            const randomTrait = traits[Math.floor(Math.random() * traits.length)];
        
            const mentionedUser = m.mentionedJid[0];
            const username = mentionedUser.split('@')[0];
        
            const messageText = `
    *Character Check* 🕵️‍♂️✨
        
    👤 Name: *@${username}*
    📜 Trait: *${randomTrait}*
            `.trim();
        
            const imageUrl = 'https://i.ibb.co/xz5JwB6/Xlicon-Pic.jpg'; // Replace with your desired image URL
        
            try {
                // Send the message with the image URL
                await XliconBotInc.sendMessage(m.chat, {
                    image: { url: imageUrl },
                    caption: messageText,
                    mentions: [mentionedUser],
                });
            } catch (error) {
                console.error('Error sending image:', error);
                replygcxlicon('Failed to send image. Please try again later.');
            }
        }
        
  }
}

module.exports = { commands, handler };
