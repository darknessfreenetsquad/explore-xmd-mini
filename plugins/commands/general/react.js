// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["react"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      XliconBotInc.sendMessage(m.chat, { react: { text: args[0], key: m.quoted ? m.quoted.key : m.key }})
    }
    
  }
}

module.exports = { commands, handler };
