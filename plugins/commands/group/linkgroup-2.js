// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["linkgroup","linkgrup","linkgc","urlgroup","urlgrup","urlgc"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    				if (!m.isGroup) return XliconStickGroup()
    				if (!m.isAdmin) return XliconStickAdmin()
    				if (!m.isBotAdmin) return XliconStickBotAdmin()
    				let response = await XliconBotInc.groupInviteCode(m.chat)
    				await XliconBotInc.sendMessage(m.chat, { text: `https://chat.whatsapp.com/${response}\n\nLink Group : ${(await XliconBotInc.groupMetadata(m.chat)).subject}`, detectLink: true }, { quoted: m });
    			}
    			
  }
}

module.exports = { commands, handler };
