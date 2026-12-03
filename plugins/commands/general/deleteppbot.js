// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["deleteppbot","delbotpp","delppbot"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    if (!XliconTheCreator) return XliconStickOwner()
        await XliconBotInc.removeProfilePicture(XliconBotInc.user.id)
        replygcxlicon(`Success in deleting bot's profile picture`)
        }
        
  }
}

module.exports = { commands, handler };
