// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["setprefix"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    if (!XliconTheCreator) return XliconStickOwner()
        if (!text) return replygcxlicon(`Example : ${prefix + command} #`)
        global.xprefix = text
        replygcxlicon(`Prefix successfully changed to ${text}`)
        
  }
}

module.exports = { commands, handler };
