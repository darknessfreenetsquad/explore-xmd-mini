// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["texttospeech-indo","tts-indo","ttsindo"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    				if (!text) return replygcxlicon('Where is the text you want to convert to audio??')
    				let { tts } = require('../lib/tts')
    				let anu = await tts(text)
    				XliconBotInc.sendMessage(m.chat, { audio: anu, ptt: true, mimetype: 'audio/mpeg' }, { quoted: m })
    			}
    			
  }
}

module.exports = { commands, handler };
