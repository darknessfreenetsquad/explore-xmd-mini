// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["couple"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!m.isGroup) return XliconStickGroup(); // Ensure it's a group
    
      // Get all participants in the group
      let member = participants.map(u => u.id);
      let orang = member[Math.floor(Math.random() * member.length)]; // Random member for one partner
      let jodoh = member[Math.floor(Math.random() * member.length)]; // Random member for the other partner
    
      // Image URL to use
      const imageUrl = 'https://i.ibb.co/xz5JwB6/Xlicon-Pic.jpg';
    
      try {
          // Send the message with the image, caption, and mention the users
          await XliconBotInc.sendMessage(m.chat, {
              image: { url: imageUrl },
              caption: `💏Couple\n\n@${orang.split('@')[0]}\n\n❤️\n\n@${jodoh.split('@')[0]}\n\nCieeee, What's Going On❤️💖👀`,
              mentions: [orang, jodoh] // Mentions both users
          });
      } catch (error) {
          console.error('Error sending message:', error);
          await XliconBotInc.sendMessage(m.chat, { text: 'Failed to send message. Please try again later.' });
      }
      }
      
  }
}

module.exports = { commands, handler };
