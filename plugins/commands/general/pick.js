// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["pick"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      // Check if the message is in a group and if there's text provided
      if (!m.isGroup) return XliconStickGroup();
      if (!text) return replygcxlicon(`What do you want to pick? 🤔\nExample: ${prefix + command} idiot 😜`);
    
      // Get group metadata and participants
      const groupMetadata = await XliconBotInc.groupMetadata(m.chat).catch(() => {}) || "";
      const participants = groupMetadata ? groupMetadata.participants : [];
      let member = participants.map((u) => u.id);
    
      // Get a random member
      let xliconshimts = member[Math.floor(Math.random() * member.length)];
    
      // Image URL to use
      const imageUrl = 'https://i.ibb.co/xz5JwB6/Xlicon-Pic.jpg';
    
      try {
         
          // Send the message with the image, text, and mention
          await XliconBotInc.sendMessage(m.chat, {
              image: { url: imageUrl },
              caption: `The most *${text}* here is *@${xliconshimts.split("@")[0]}* 😜✨`,
              mentions: [xliconshimts] // Ensure that the user is mentioned in the message
          });
      } catch (error) {
          console.error('Error fetching or sending image:', error);
          replygcxlicon('Failed to send image. Please try again later.');
      }
    }
    
  }
}

module.exports = { commands, handler };
