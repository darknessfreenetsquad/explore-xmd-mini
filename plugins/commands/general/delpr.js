// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["delpr","delprem","delpremium"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
              if (!XliconTheCreator) return XliconStickOwner()
              if (!text) return replygcxlicon(`Example:\n${prefix + command} @tag`)
              const nmrnya = text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
              if (prem.checkPremiumUser(nmrnya, premium)) {
                premium.splice(prem.getPremiumPosition(nmrnya, premium), 1);
                fs.writeFileSync('./database/premium.json', JSON.stringify(premium));
                replygcxlicon(`Sukses ${command} @${nmrnya.split('@')[0]}`)
                global.db.users[nmrnya].limit = global.db.users[nmrnya].vip ? global.limit.vip : global.limit.free
                global.db.users[nmrnya].uang = global.db.users[nmrnya].vip ? global.uang.vip : global.uang.free
              } else {
                replygcxlicon(`User @${nmrnya.split('@')[0]} Not Premium❗`)
              }
            }
            
  }
}

module.exports = { commands, handler };
