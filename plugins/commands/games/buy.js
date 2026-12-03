// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["buy"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      buy(m, args, db)
    }
    
  }
}

module.exports = { commands, handler };
