// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["creategc","creategroup"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
                if (!XliconTheCreator) return XliconStickOwner()
                if (!args.join(" ")) return replygcxlicon(`Use ${prefix + command} groupname ✍️`)
                try {
                    let cret = await XliconBotInc.groupCreate(args.join(" "), [])
                    let response = await XliconBotInc.groupInviteCode(cret.id)
                    const teksop = `     「 Create Group 」 🏗️
            
            ▸ 🏷️ Name : ${cret.subject}
            ▸ 👤 Owner : @${cret.owner.split("@")[0]}
            ▸ 📅 Creation : ${moment(cret.creation * 1000).tz("Asia/Karachi").format("DD/MM/YYYY HH:mm:ss")}
            
            🔗 https://chat.whatsapp.com/${response}`
                    XliconBotInc.sendMessage(m.chat, { text: teksop, mentions: await XliconBotInc.parseMention(teksop)}, {quoted: m})
                } catch {
                    replygcxlicon(`Error ⚠️`)
                }
            }
            
  }
}

module.exports = { commands, handler };
