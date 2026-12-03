// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["smeme","stickermeme","stickmeme"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    if (!/webp/.test(mime) && /image/.test(mime)) {
    if (!text) return replygcxlicon(`Usage: ${prefix + command} text1|text2`)
    let { TelegraPh } = require('../lib/uploader')
    atas = text.split('|')[0] ? text.split('|')[0] : '-'
    bawah = text.split('|')[1] ? text.split('|')[1] : '-'
    mee = await XliconBotInc.downloadAndSaveMediaMessage(quoted)
    mem = await TelegraPh(mee)
    meme = `https://api.memegen.link/images/custom/${encodeURIComponent(atas)}/${encodeURIComponent(bawah)}.png?background=${mem}`
    memek = await XliconBotInc.sendImageAsSticker(m.chat, meme, m, { packname: global.packname, author: global.author })
    } else {
    replygcxlicon(`Send/reply image with caption ${prefix + command} text1|text2`)
    }
    }
    
  }
}

module.exports = { commands, handler };
