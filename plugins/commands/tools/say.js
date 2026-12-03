// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["say","tts","gtts"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    if (!text) return replygcxlicon('Where is the text?')
                let texttts = text
                const xliconrl = googleTTS.getAudioUrl(texttts, {
                    lang: "en",
                    slow: false,
                    host: "https://translate.google.com",
                })
                return XliconBotInc.sendMessage(m.chat, {
                    audio: {
                        url: xliconrl,
                    },
                    mimetype: 'audio/mp4',
                    ptt: true,
                    fileName: `${text}.mp3`
                }, {
                    quoted: m,
                })
            }
            
  }
}

module.exports = { commands, handler };
