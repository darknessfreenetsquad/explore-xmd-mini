// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["listcmd"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            let teks = `
    *List Hash*
    Info: *bold* hash is Locked
    ${Object.entries(global.db.sticker).map(([key, value], index) => `${index + 1}. ${value.locked ? `*${key}*` : key} : ${value.text}`).join('\n')}
    `.trim()
            XliconBotInc.sendText(m.chat, teks, m, { mentions: Object.values(global.db.sticker).map(x => x.mentionedJid).reduce((a,b) => [...a, ...b], []) })
        }
        
  }
}

module.exports = { commands, handler };
