// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["setcmd"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            if (!m.quoted) return replygcxlicon('Reply Message!')
            if (!m.quoted.fileSha256) return replygcxlicon('SHA256 Hash Missing')
            if (!text) return replygcxlicon(`For What Command?`)
            let hash = m.quoted.fileSha256.toString('base64')
            if (global.db.sticker[hash] && global.db.sticker[hash].locked) return replygcxlicon('You have no permission to change this sticker command')
            global.db.sticker[hash] = {
                text,
                mentionedJid: m.mentionedJid,
                creator: m.sender,
                at: + new Date,
                locked: false,
            }
            replygcxlicon(`Done!`)
        }
        
  }
}

module.exports = { commands, handler };
