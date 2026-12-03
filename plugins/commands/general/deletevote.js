// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["deletevote","delvote","hapusvote"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!m.isGroup) return XliconStickGroup()
      if (!(m.chat in vote)) return replygcxlicon(`_*no voting in this group!*_\n\n*${prefix}vote* - to start voting`)
      delete vote[m.chat]
      replygcxlicon('Successfully Deleted Vote Session In This Group')
    }
      
  }
}

module.exports = { commands, handler };
