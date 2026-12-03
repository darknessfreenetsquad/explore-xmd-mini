// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["toqr","qr"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    				if (!text) return replygcxlicon(`Please include a text or link\n\nFor Example:\n*${prefix + command}* wassup`)
    				XliconStickWait()
    				await XliconBotInc.sendMessage(m.chat, { image: { url: 'https://api.qrserver.com/v1/create-qr-code/?size=1000x1000&data=' + text }, caption: 'Here you go!' }, { quoted: m })
    			}
    			
  }
}

module.exports = { commands, handler };
