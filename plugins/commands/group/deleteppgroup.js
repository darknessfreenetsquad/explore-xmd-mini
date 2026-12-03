// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["deleteppgroup","delppgc","deleteppgc","delppgroup"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
                      if (!m.isGroup) return XliconStickGroup()
                      if (!m.isAdmin && !XliconTheCreator) return XliconStickAdmin()
                      if (!m.isBotAdmin) return XliconStickBotAdmin()
                          await XliconBotInc.removeProfilePicture(m.chat)
                          }
                          
  }
}

module.exports = { commands, handler };
