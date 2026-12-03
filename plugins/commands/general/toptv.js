// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["toptv"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    				if (!/video/.test(mime)) return replygcxlicon(`Send/Reply the video you want to use as a PTV message with caption ${prefix + command}`)
    				if ((m.quoted ? m.quoted.type : m.type) === 'videoMessage') {
    					const anu = await (m.quoted ? m.quoted.download() : m.download())
    					const msg = await generateWAMessageContent({ video: anu }, { upload: XliconBotInc.waUploadToServer })
    					await XliconBotInc.relayMessage(m.chat, { ptvMessage: msg.videoMessage }, {})
    				} else {
    					replygcxlicon('Reply Videos You Want to Convert to PTV Messages!')
    				}
    			}
    			
  }
}

module.exports = { commands, handler };
