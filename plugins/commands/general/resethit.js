// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["resethit","resettotalhit"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
                if (!XliconTheCreator) return XliconStickOwner()
                global.db.settings[botNumber].totalhit = 0
                replygcxlicon(`Done! ✅`)
            }
            
  }
}

module.exports = { commands, handler };
