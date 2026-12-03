// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["s","sticker","stiker"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    if (!quoted) return replygcxlicon(`Send/Reply Images/Videos/Gifs With Captions ${prefix+command}\nVideo Duration 1-9 Seconds`)
    if (/image/.test(mime)) {
    let media = await quoted.download()
    let encmedia = await XliconBotInc.sendImageAsSticker(m.chat, media, m, { packname: global.packname, author: global.author })
    } else if (/video/.test(mime)) {
    if ((quoted.msg || quoted).seconds > 11) return replygcxlicon('Send/Reply Images/Videos/Gifs With Captions ${prefix+command}\nVideo Duration 1-9 Seconds')
    let media = await quoted.download()
    let encmedia = await XliconBotInc.sendVideoAsSticker(m.chat, media, m, { packname: global.packname, author: global.author })
    } else {
    replygcxlicon(`Send/Reply Images/Videos/Gifs With Captions ${prefix+command}\nVideo Duration 1-9 Seconds`)
    }
    }
    
  }
}

module.exports = { commands, handler };
