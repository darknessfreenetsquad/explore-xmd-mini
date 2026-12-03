// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["coffee","kopi"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      await XliconStickWait()    
      try {
          // Get a random coffee image
          const imageUrl = 'https://coffee.alexflipnote.dev/random';
          const imageBuffer = await axios.get(imageUrl, { responseType: 'arraybuffer' }).then(res => Buffer.from(res.data));
    
          // Create the message content with emojis
          const caption = `☕ Hi ${m.pushName}!\n_*Here is the result of: ${command}*_`;
    
          // Send the message with the coffee image
          await XliconBotInc.sendMessage(m.chat, {
              image: imageBuffer,
              caption: caption,
              mentions: [m.sender]
          });
    
      } catch (e) {
          console.error('Error:', e);
          return replygcxlicon('❗ *Error:* Something went wrong! ⚠️');
      }
    }
    
  }
}

module.exports = { commands, handler };
