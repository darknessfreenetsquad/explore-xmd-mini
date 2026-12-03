// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["toaud","toaudio"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    				if (!/video/.test(mime) && !/audio/.test(mime)) return replygcxlicon(`Send/Reply Video/Audio that you want to make into audio with captions ${prefix + command}`)
    				XliconStickWait()
    				let media = await (m.quoted ? m.quoted.download() : m.download())
    				let audio = await toAudio(media, 'mp4')
    				await XliconBotInc.sendMessage(m.chat, { audio: audio, mimetype: 'audio/mpeg'}, { quoted : m })
    			}
    			
  }
}

module.exports = { commands, handler };
