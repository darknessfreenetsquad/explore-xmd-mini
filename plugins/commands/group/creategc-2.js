// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["creategc"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
              if (!XliconTheCreator) return XliconStickOwner()
              if (!text) return replygcxlicon(`Example:\n${prefix + command} *Gc Name*`)
              let group = await XliconBotInc.groupCreate(q, [m.sender])
              let res = await XliconBotInc.groupInviteCode(group.id)
              await XliconBotInc.sendMessage(m.chat, { text: `*Link Group :* *https://chat.whatsapp.com/${res}*\n\n*Group Name :* *${q}*`, detectLink: true }, { quoted: m });
              await XliconBotInc.groupParticipantsUpdate(group.id, [m.sender], 'promote')
              await XliconBotInc.sendMessage(group.id, { text: 'Done' })
            }
            
  }
}

module.exports = { commands, handler };
