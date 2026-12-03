// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["slot"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      await gameSlot(XliconBotInc, m, global.db.users)
    }
    
  }
}

module.exports = { commands, handler };
