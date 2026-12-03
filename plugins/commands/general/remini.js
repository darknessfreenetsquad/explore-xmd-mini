// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["remini"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!quoted) return replygcxlicon(`Where is the picture? 📸`);
        if (!/image/.test(mime)) return replygcxlicon(`Send/Reply Photos With Captions ${prefix + command}`);
    
        await XliconStickWait();
        const { remini } = require('../lib/remini');
        let media = await quoted.download();
        let proses = await remini(media, "enhance");
    
        const replyMessage = `Hi ${m.pushName},\n_*Here is the result of: ${command}*_\n\n` +
                             `📸 *Enhanced Image*`;
    
        // Send the enhanced image
        await XliconBotInc.sendMessage(m.chat, {
            image: proses,
            caption: replyMessage,
            mentions: [m.sender]
        });
    }
    
  }
}

module.exports = { commands, handler };
