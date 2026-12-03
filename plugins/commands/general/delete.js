// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["delete","del","d"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    				if (!m.quoted) return replygcxlicon('Reply to the message you want to delete')
    				await XliconBotInc.sendMessage(m.chat, { delete: { remoteJid: m.chat, fromMe: m.isBotAdmin ? false : true, id: m.quoted.id, participant: m.quoted.sender }})
    			}
    			
  }
}

module.exports = { commands, handler };
