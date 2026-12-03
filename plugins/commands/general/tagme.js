// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["tagme"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      XliconBotInc.sendMessage(m.chat, { text: `@${m.sender.split('@')[0]}`, mentions: [m.sender] }, { quoted: m })
    }
    
  }
}

module.exports = { commands, handler };
