// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["tagall"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
                              if (!m.isGroup) return XliconStickGroup()
                              if (!m.isAdmin) return XliconStickAdmin()
                              if (!m.isBotAdmin) return XliconStickBotAdmin()
                              let teks = `*Tag All*\n\n*Message :* ${q ? q : ''}\n\n`
                              for (let mem of m.metadata.participants) {
                                teks += `${setv} @${mem.id.split('@')[0]}\n`
                              }
                              await XliconBotInc.sendMessage(m.chat, { text: teks, mentions: m.metadata.participants.map(a => a.id) }, { quoted: m })
                            }
                            
  }
}

module.exports = { commands, handler };
