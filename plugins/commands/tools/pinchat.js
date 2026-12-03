// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["pinchat"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!XliconTheCreator) return XliconStickOwner()
      if (m.isGroup) return XliconStickPrivate()
      XliconBotInc.chatModify({ pin: true }, m.chat)
      }
      
  }
}

module.exports = { commands, handler };
