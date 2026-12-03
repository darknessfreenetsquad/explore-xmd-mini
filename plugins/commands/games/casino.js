// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["casino"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      await gameCasinoSolo(XliconBotInc, m, prefix, global.db.users)
    }
    
  }
}

module.exports = { commands, handler };
