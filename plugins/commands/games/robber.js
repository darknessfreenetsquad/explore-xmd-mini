// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["robber","rob"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      await gameMerampok(m, global.db.users)
    }
    
  }
}

module.exports = { commands, handler };
