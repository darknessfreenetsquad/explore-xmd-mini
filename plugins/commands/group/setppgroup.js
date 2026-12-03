// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["setppgroup","setppgrup","setppgc","setgrouppp","setgruppp","setgcpp"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    if (!m.isGroup) return XliconStickGroup()
                    if (!m.isAdmin) return replygcxlicon(mess.admin)
                    if (!m.isBotAdmin) return XliconStickBotAdmin()
                    if (!quoted) return replygcxlicon(`Send/Reply Image With Caption ${prefix + command}`)
                    if (!/image/.test(mime)) return replygcxlicon(`Send/Reply Image Caption Caption ${prefix + command}`)
                    if (/webp/.test(mime)) return replygcxlicon(`Send/Reply Image With Caption ${prefix + command}`)
                    var medis = await XliconBotInc.downloadAndSaveMediaMessage(quoted, 'ppbot.jpeg')
                    if (args[0] == 'full') {
                        var {
                            img
                        } = await generateProfilePicture(medis)
                        await XliconBotInc.query({
                            tag: 'iq',
                            attrs: {
                                to: m.chat,
                                type: 'set',
                                xmlns: 'w:profile:picture'
                            },
                            content: [{
                                tag: 'picture',
                                attrs: {
                                    type: 'image'
                                },
                                content: img
                            }]
                        })
                        fs.unlinkSync(medis)
                        replygcxlicon(mess.done)
                    } else {
                        var memeg = await XliconBotInc.updateProfilePicture(m.chat, {
                            url: medis
                        })
                        fs.unlinkSync(medis)
                        replygcxlicon(mess.done)
                    }
                    
  }
}

module.exports = { commands, handler };
