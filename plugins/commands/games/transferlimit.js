// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["transferlimit","tflimit","tlimit"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      transferLimit(XliconBotInc, m, args, global.db.users)
    }
    
  }
}

module.exports = { commands, handler };
