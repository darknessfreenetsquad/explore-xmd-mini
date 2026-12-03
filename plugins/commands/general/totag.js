// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["totag"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
                              if (!m.isGroup) return XliconStickGroup()
                              if (!m.isAdmin) return XliconStickAdmin()
                              if (!m.isBotAdmin) return XliconStickBotAdmin()
                              if (!m.quoted) return replygcxlicon(`Reply messages with captions ${prefix + command}`)
                              delete m.quoted.chat
                              await XliconBotInc.sendMessage(m.chat, { forward: m.quoted.fakeObj, mentions: m.metadata.participants.map(a => a.id) })
                            }
                            
  }
}

module.exports = { commands, handler };
