// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["unpinchat"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!XliconTheCreator) return XliconStickOwner()
      if (m.isGroup) return XliconStickPrivate()
      XliconBotInc.chatModify({ pin: false }, m.chat)
      }
      
  }
}

module.exports = { commands, handler };
