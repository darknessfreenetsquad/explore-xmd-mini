// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["hidetag","h"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
                              if (!m.isGroup) return XliconStickGroup()
                                if (!XliconTheCreator) return XliconStickAdmin()
                              XliconBotInc.sendMessage(m.chat, { text : q ? q : '' , mentions: m.metadata.participants.map(a => a.id)}, { quoted: m })
                            }
                            
  }
}

module.exports = { commands, handler };
