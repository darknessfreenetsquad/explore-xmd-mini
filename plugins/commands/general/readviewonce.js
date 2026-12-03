// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["readviewonce","vv","readviewone","rvo"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!m.quoted) return replygcxlicon(`Reply view once message\nExample: ${prefix + command}`)
      if (m.quoted.msg.viewOnce) {
        m.quoted.msg.viewOnce = false
        await XliconBotInc.sendMessage(m.chat, { forward: m.quoted }, { quoted: m })
      } else if (m.quoted.msg.message && m.quoted.msg.message.audioMessage && m.quoted.msg.message.audioMessage.viewOnce) {
        m.quoted.msg.message.audioMessage.viewOnce = false
        m.quoted.msg.message.audioMessage.contextInfo = { forwardingScore: 1, isForwarded: true, mentionedJid: [m.sender] }
        await XliconBotInc.relayMessage(m.chat, m.quoted.msg.message, {})
      } else {
        replygcxlicon(`Reply view once message\nExample: ${prefix + command}`)
      }
    }
    
  }
}

module.exports = { commands, handler };
