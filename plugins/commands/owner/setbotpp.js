// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["setbotpp","setpp","setpp","setppbot"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    if (!XliconTheCreator) return XliconStickOwner()
                      if (!quoted) return replygcxlicon(`Send/Reply Image With Caption ${prefix + command}`)
                      if (!/image/.test(mime)) return replygcxlicon(`Send/Reply Image With Caption ${prefix + command}`)
                      if (/webp/.test(mime)) return replygcxlicon(`Send/Reply Image With Caption ${prefix + command}`)
                      var medis = await XliconBotInc.downloadAndSaveMediaMessage(quoted, 'ppbot.jpeg')
                      if (args[0] == 'full') {
                          var {
                              img
                          } = await generateProfilePicture(medis)
                          await XliconBotInc.query({
                              tag: 'iq',
                              attrs: {
                                  to: botNumber,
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
                          var memeg = await XliconBotInc.updateProfilePicture(botNumber, {
                              url: medis
                          })
                          fs.unlinkSync(medis)
                          replygcxlicon(mess.done)
                      }
                      
  }
}

module.exports = { commands, handler };
