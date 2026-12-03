// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["telestick"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    	if (m.isGroup) return XliconStickPrivate()
    		if (args[0] && args[0].match(/(https:\/\/t.me\/addstickers\/)/gi)) {
    		let xliconresources = await Telesticker(args[0])
    		await replygcxlicon(`Sending ${xliconresources.length} stickers...`)
    		if (m.isGroup && xliconresources.length > 30) {
    			await replygcxlicon('Number of stickers more than 30, bot will send it in private chat.')
    			for (let i = 0; i < xliconresources.length; i++) {
    				XliconBotInc.sendMessage(m.sender, { sticker: { url: xliconresources[i].url }})
    			}
    		} else {
    			for (let i = 0; i < xliconresources.length; i++) {
    				XliconBotInc.sendMessage(m.chat, { sticker: { url: xliconresources[i].url }})
    			}
    		}
    	} else replygcxlicon(`Where is the telegram sticker link?\nExample. ${prefix + command} https://t.me/addstickers/FriendlyDeath`)
    }
    
  }
}

module.exports = { commands, handler };
