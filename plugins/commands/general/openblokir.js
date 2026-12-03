// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["openblokir","unblokir","openblock","unblock"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
              if (!XliconTheCreator) return XliconStickOwner()
              if (!text && !m.quoted) {
                replygcxlicon(`Example: ${prefix + command} 91xxx`)
              } else {
                const numbersOnly = m.isGroup ? (text ? text.replace(/\D/g, '') + '@s.whatsapp.net' : m.quoted?.sender) : m.chat
                await XliconBotInc.updateBlockStatus(numbersOnly, 'unblock').then((a) => replygcxlicon(mess.done)).catch((err) => replygcxlicon('Fail!'))
              }
            }
            
  }
}

module.exports = { commands, handler };
