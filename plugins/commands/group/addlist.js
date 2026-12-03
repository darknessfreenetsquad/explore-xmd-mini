// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["addlist"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    if (!XliconTheCreator) return XliconStickOwner()
    if (!m.isGroup) return XliconStickGroup()
    var args1 = text.split("@")[0]
    var args2 = text.split("@")[1]
    if (!q.includes("@")) return replygcxlicon(`Usage Example: ${prefix+command} *Item Name@Item*\n\n_Example_\n\n${prefix+command} namelist@List`)
    if (isAlreadyResponList(m.chat, args1, db_respon_list)) return replygcxlicon(`List of responses with key : *${args1}* already in this group.`)
    if (/image/.test(mime)) {
    media = await XliconBotInc.downloadAndSaveMediaMessage(quoted)
    mem = await TelegraPh(media)
    addResponList(m.chat, args1, args2, true, `${mem}`, db_respon_list)
    replygcxlicon(`Successfully set list message with key : *${args1}*`)
    if (fs.existsSync(media)) fs.unlinkSync(media)
    } else {
    addResponList(m.chat, args1, args2, false, '-', db_respon_list)
    replygcxlicon(`Successful Add List With Key : *${args1}*`)
    }
    
  }
}

module.exports = { commands, handler };
