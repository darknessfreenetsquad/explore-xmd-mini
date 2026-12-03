// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["addpr","addprem","addpremium"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
              if (!XliconTheCreator) return XliconStickOwner()
              if (!text) return replygcxlicon(`Example:\n${prefix + command} @tag|time(s/m/h/d)`)
              let [teks1, teks2] = text.split`|`
              const nmrnya = teks1.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
              const onWa = await XliconBotInc.onWhatsApp(nmrnya)
              if (!onWa.length > 0) return replygcxlicon('This number is not registered on WhatsApp!')
              if (teks2) {
                prem.addPremiumUser(nmrnya, teks2, premium);
                replygcxlicon(`Success ${command} @${nmrnya.split('@')[0]} During ${teks2}`)
                global.db.users[nmrnya].limit = global.db.users[nmrnya].vip ? global.limit.vip : global.limit.premium
                global.db.users[nmrnya].uang = global.db.users[nmrnya].vip ? global.uang.vip : global.uang.premium
              } else {
                replygcxlicon(`Enter the time!\nExample: ${prefix + command} @tag|time`)
              }
            }
            
  }
}

module.exports = { commands, handler };
