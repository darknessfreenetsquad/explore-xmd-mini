// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["lockcmd"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            if (!XliconTheCreator) return XliconStickOwner()
            if (!m.quoted) return replygcxlicon('Reply Message!')
            if (!m.quoted.fileSha256) return replygcxlicon('SHA256 Hash Missing')
            let hash = m.quoted.fileSha256.toString('base64')
            if (!(hash in global.db.sticker)) return replygcxlicon('Hash not found in database')
            global.db.sticker[hash].locked = !/^un/i.test(command)
            replygcxlicon('Done!')
        }
        
  }
}

module.exports = { commands, handler };
