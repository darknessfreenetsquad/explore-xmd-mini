// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["daily","claim"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      daily(XliconBotInc, m, global.db.users)
    }
    
  }
}

module.exports = { commands, handler };
