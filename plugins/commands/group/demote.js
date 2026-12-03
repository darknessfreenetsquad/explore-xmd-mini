// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["demote"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    				if (!m.isGroup) return XliconStickGroup()
    				if (!m.isAdmin) return XliconStickAdmin()
    				if (!m.isBotAdmin) return XliconStickBotAdmin()
    				if (!text && !m.quoted) {
    					replygcxlicon(`Example: ${prefix + command} 91xxx`)
    				} else {
    					const numbersOnly = text ? text.replace(/\D/g, '') + '@s.whatsapp.net' : m.quoted?.sender
    					await XliconBotInc.groupParticipantsUpdate(m.chat, [numbersOnly], 'demote').catch((err) => replygcxlicon('Failed!'))
    					replygcxlicon(mess.done)
    				}
    			}
    			
  }
}

module.exports = { commands, handler };
