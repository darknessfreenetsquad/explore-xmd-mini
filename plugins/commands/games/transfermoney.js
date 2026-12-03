// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["transfermoney","tmoney","transfer"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      transferUang(XliconBotInc, m, args, global.db.users)
    }
    
  }
}

module.exports = { commands, handler };
