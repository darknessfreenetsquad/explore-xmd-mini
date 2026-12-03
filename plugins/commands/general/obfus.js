// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["obfus","obfuscate"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    if (!text) return replygcxlicon(`Example ${prefix+command} const xliconbot = require('baileys')`)
    await XliconStickWait()                
    try {
    let meg = await obfus(text)
    replygcxlicon(`Success
    ${meg.result}`)
    } catch {
    	replygcxlicon(`Use the command properly\nExample ${prefix+command} const xliconbot = require('baileys')`)
    }
    }
    
  }
}

module.exports = { commands, handler };
