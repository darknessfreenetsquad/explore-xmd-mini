// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["aesthetic"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      await XliconStickWait();
      var notnot = JSON.parse(fs.readFileSync('./src/media/randompics/aesthetic.json'));
      var hasil = pickRandom(notnot);
    
      // Formatting the reply message with emojis
      const replyMessage = `🌟 Hi ${m.pushName} 🌟\n\n`
          + `✨ *Here is the result of: ${command}* ✨\n\n`
          + `🖼️ *Image URL:* ${hasil.url}\n`
          + `💡 *Enjoy the aesthetic!*`;
    
      // Sending the image and caption directly
      await XliconBotInc.sendMessage(m.chat, {
          image: { url: hasil.url },
          caption: replyMessage,
          mentions: [m.sender]
      });
    
    }
    
  }
}

module.exports = { commands, handler };
