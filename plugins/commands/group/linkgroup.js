// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["linkgroup","linkgrup","linkgc","gclink","grouplink","gruplink"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            if (!m.isGroup) return XliconStickGroup()
            if (!m.isAdmin && !isGroupOwner && !XliconTheCreator) return XliconStickAdmin()
            if (!m.isBotAdmin) return XliconStickBotAdmin()
            let response = await XliconBotInc.groupInviteCode(m.chat)
            XliconBotInc.sendText(m.chat, `👥 *GROUP LINK*\n📛 *Name :* ${groupMetadata.subject}\n👤 *Group Owner :* ${groupMetadata.owner !== undefined ? '+'+ groupMetadata.owner.split`@`[0] : 'Not known'}\n🌱 *ID :* ${groupMetadata.id}\n🔗 *Chat Link :* https://chat.whatsapp.com/${response}\n👥 *Member :* ${groupMetadata.participants.length}\n`, m, {
                detectLink: true
            })
            }
        
  }
}

module.exports = { commands, handler };
