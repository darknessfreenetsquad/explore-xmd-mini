// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["shutdown"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    if (!XliconTheCreator) return XliconStickOwner();
          replygcxlicon(`🔄 Restarting the bot. This will take a few seconds...`);
          
          await sleep(3000);
          process.exit();
          
  }
}

module.exports = { commands, handler };
