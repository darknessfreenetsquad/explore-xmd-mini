// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["tovn","toptt","tovoice"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    				if (!/video/.test(mime) && !/audio/.test(mime)) return replygcxlicon(`Send/Reply Video/Audio that you want to make into audio with captions ${prefix + command}`)
    				XliconStickWait()
    				let media = await (m.quoted ? m.quoted.download() : m.download())
    				let audio = await toPTT(media, 'mp4')
    				await XliconBotInc.sendMessage(m.chat, { audio: audio, mimetype: 'audio/ogg; codecs=opus', ptt: true }, { quoted: m })
    			}
    			
  }
}

module.exports = { commands, handler };
