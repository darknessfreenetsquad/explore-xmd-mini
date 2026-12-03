// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["friend","searchfriend"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
                  await XliconStickWait()
                  let teman = pickRandom(xliconverifieduser)
                  setTimeout(() => {
                  }, 1000)
                  setTimeout(() => {
                  replygcxlicon('Managed to Get One Person')
                  }, 5000)
                  setTimeout(() => {
                  XliconBotInc.sendMessage(m.chat, {text: `Here @${teman.split("@")[0]}`, mentions: [teman]}, { quoted : m })
                  }, 9000)
                  }
                  
  }
}

module.exports = { commands, handler };
