// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["clearchat"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!XliconTheCreator) return XliconStickOwner()
      XliconBotInc.chatModify({ delete: true, lastMessages: [{ key: m.key, messageTimestamp: m.messageTimestamp }] }, m.chat)
      }
      
  }
}

module.exports = { commands, handler };
