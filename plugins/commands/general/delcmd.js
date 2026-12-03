// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["delcmd"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            let hash = m.quoted.fileSha256.toString('base64')
            if (!hash) return replygcxlicon(`No hashes`)
            if (global.db.sticker[hash] && global.db.sticker[hash].locked) return replygcxlicon('You have no permission to delete this sticker command')             
            delete global.db.sticker[hash]
            replygcxlicon(`Done!`)
        }
        
  }
}

module.exports = { commands, handler };
