// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["toimage","toimg"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    				if (!/webp/.test(mime)) return replygcxlicon(`Reply Video/Sticker with caption *${prefix + command}*`)
    				XliconStickWait()
    				let media = await XliconBotInc.downloadAndSaveMediaMessage(qmsg)
    				let ran = await getRandom('.png')
    				exec(`ffmpeg -i ${media} ${ran}`, (err) => {
    					fs.unlinkSync(media)
    					if (err) return replygcxlicon('Fail❗')
    					let buffer = fs.readFileSync(ran)
    					XliconBotInc.sendMessage(m.chat, { image: buffer }, { quoted: m })
    					fs.unlinkSync(ran)
    				})
    			}
    			
  }
}

module.exports = { commands, handler };
