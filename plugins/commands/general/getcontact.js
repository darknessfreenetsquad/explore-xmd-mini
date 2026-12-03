// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["getcontact","getcon"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
                            if (!m.isGroup) return XliconStickGroup()
                            if (!(m.isAdmin || XliconTheCreator)) return XliconStickAdmin()
                            xliconbigpp = await XliconBotInc.sendMessage(m.chat, {
                                text: `\nGroup: *${groupMetadata.subject}*\nMember: *${participants.length}*`
                            }, {quoted: m, ephemeralExpiration: 86400})
                            await sleep(1000)
                            XliconBotInc.sendContact(m.chat, participants.map(a => a.id), xliconbigpp)
                            }
                            
  }
}

module.exports = { commands, handler };
