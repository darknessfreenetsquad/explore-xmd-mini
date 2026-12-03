// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["swm","steal","stickerwm","take"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    if (!args.join(" ")) return replygcxlicon(`Where is the text?`)
    const swn = args.join(" ")
    const pcknm = swn.split("|")[0]
    const atnm = swn.split("|")[1]
    if (m.quoted.isAnimated === true) {
    XliconBotInc.downloadAndSaveMediaMessage(quoted, "gifee")
    XliconBotInc.sendMessage(m.chat, {sticker:fs.readFileSync("gifee.webp")}, m, { packname: pcknm, author: atnm })
    } else if (/image/.test(mime)) {
    let media = await quoted.download()
    let encmedia = await XliconBotInc.sendImageAsSticker(m.chat, media, m, { packname: pcknm, author: atnm })
    } else if (/video/.test(mime)) {
    if ((quoted.msg || quoted).seconds > 11) return replygcxlicon('Maximum 10 Seconds!')
    let media = await quoted.download()
    let encmedia = await XliconBotInc.sendVideoAsSticker(m.chat, media, m, { packname: pcknm, author: atnm })
    } else {
    replygcxlicon(`Photo/Video?`)
    }
    }
    
  }
}

module.exports = { commands, handler };
