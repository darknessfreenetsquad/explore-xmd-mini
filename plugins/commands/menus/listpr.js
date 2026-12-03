// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["listpr","listprem","listpremium"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
              if (!XliconTheCreator) return XliconStickOwner()
              let txt = `*------「 LIST PREMIUM 」------*\n\n`
              for (let userprem of premium) {
                txt += `➸ *Number*: @${userprem.id.split('@')[0]}\n➸ *Limit*: ${global.db.users[userprem.id].limit}\n➸ *Money*: ${global.db.users[userprem.id].uang.toLocaleString('id-ID')}\n➸ *Expired*: ${formatDate(userprem.expired)}\n\n`
              }
              replygcxlicon(txt)
            }
            
  }
}

module.exports = { commands, handler };
