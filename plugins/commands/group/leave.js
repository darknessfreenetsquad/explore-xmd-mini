// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["leave","leavegc"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
              if (!XliconTheCreator) return XliconStickOwner()
              await XliconBotInc.groupLeave(m.chat).then((res) => replygcxlicon(jsonformat(res))).catch((err) => replygcxlicon(jsonformat(err)))
            }
            
  }
}

module.exports = { commands, handler };
