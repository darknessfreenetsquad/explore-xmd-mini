// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["dbinary"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    if (!q) return replygcxlicon(`Send/reply text with captions ${prefix + command}`)
    await XliconStickWait()    
    let { dBinary } = require('../lib/binary')
    let db = await dBinary(`${q}`)
    replygcxlicon(db)
    }
    
  }
}

module.exports = { commands, handler };
