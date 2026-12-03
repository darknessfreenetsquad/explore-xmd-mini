// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["soulmate"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!m.isGroup) return XliconStickGroup(); // Ensure it's a group
      let member = participants.map(u => u.id);
      let me = m.sender;
      let jodoh = member[Math.floor(Math.random() * member.length)];
    
      // Image URL to use
      const imageUrl = 'https://i.ibb.co/xz5JwB6/Xlicon-Pic.jpg';
    
      try {
         
          // Send the message with the image, caption, and mention the users
          await XliconBotInc.sendMessage(m.chat, {
              image: { url: imageUrl },
              caption: `👫Your Soulmate Is\n\n@${me.split('@')[0]}\n\n❤️\n\n@${jodoh.split('@')[0]}`,
              mentions: [me, jodoh] // Mentions both users
          });
      } catch (error) {
          console.error('Error fetching or sending image:', error);
          replygcxlicon('Failed to send image. Please try again later.');
      }
      }            
      
  }
}

module.exports = { commands, handler };
