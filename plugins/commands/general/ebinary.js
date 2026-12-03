// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["ebinary"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    if (!q) return replygcxlicon(`Send/reply text with captions ${prefix + command}`)
    await XliconStickWait()                
    let { eBinary } = require('../lib/binary')
    let eb = await eBinary(`${q}`)
    replygcxlicon(eb)
    }
    
  }
}

module.exports = { commands, handler };
