// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["ssweb"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    				if (!text) return replygcxlicon(`Example: ${prefix + command} https://github.com/salmanytofficial`)
    				if (!text.startsWith('http')) {
    					let buf = 'https://image.thum.io/get/width/1900/crop/1000/fullpage/https://' + q;
    					await XliconBotInc.sendMessage(m.chat, { image: { url: buf }, caption: 'Done' }, { quoted: m })
    				} else {
    					let buf = 'https://image.thum.io/get/width/1900/crop/1000/fullpage/' + q;
    					await XliconBotInc.sendMessage(m.chat, { image: { url: buf }, caption: 'Done' }, { quoted: m })
    				}
    			}
    			
  }
}

module.exports = { commands, handler };
