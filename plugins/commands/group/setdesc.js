// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["setdesc","setdescgc","setdesk","setdeskgc"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    				if (!m.isGroup) return XliconStickGroup()
    				if (!m.isAdmin) return XliconStickAdmin()
    				if (!m.isBotAdmin) return XliconStickBotAdmin()
    				if (!text && !m.quoted) {
    					replygcxlicon(`Example: ${prefix + command} textnya`)
    				} else {
    					const teksnya = text ? text : m.quoted.text
    					await XliconBotInc.groupUpdateDescription(m.chat, teksnya).catch((err) => replygcxlicon('Fail!'))
    				}
    			}
    			
  }
}

module.exports = { commands, handler };
