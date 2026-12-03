// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["q","quoted"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    				if (!m.quoted) return replygcxlicon('Reply the message!')
    				const anu = await m.getQuotedObj()
    				if (!anu) return replygcxlicon('Format Not Available!')
    				if (!anu.quoted) return replygcxlicon('The Message You Reply Does Not Contain a Reply')
    				await XliconBotInc.relayMessage(m.chat, { [anu.quoted.type]: anu.quoted.msg }, {})
    			}
    			
  }
}

module.exports = { commands, handler };
