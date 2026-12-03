// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["togif"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    				if (!/webp/.test(mime) && !/video/.test(mime)) return replygcxlicon(`Reply Video/Sticker with caption *${prefix + command}*`)
    				XliconStickWait()
    				let { webp2mp4File } = require('../lib/uploader')
    				let media = await XliconBotInc.downloadAndSaveMediaMessage(qmsg)
    				let webpToMp4 = await webp2mp4File(media)
    				await XliconBotInc.sendMessage(m.chat, { video: { url: webpToMp4.result, caption: 'Convert Webp To Video' }, gifPlayback: true }, { quoted: m })
    				await fs.unlinkSync(media)
    			}
    			
  }
}

module.exports = { commands, handler };
