// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["ringtone"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
              if (!text) return replygcxlicon(`Example: ${prefix + command} black rover`)
              let anu = await ringtone(text)
              let result = pickRandom(anu)
              await XliconBotInc.sendMessage(m.chat, { audio: { url: result.audio }, fileName: result.title + '.mp3', mimetype: 'audio/mpeg' }, { quoted: m })
            }
            
  }
}

module.exports = { commands, handler };
