// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["profile","cekme","cek"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      const user = Object.keys(global.db.users)
      const infoUser = global.db.users[m.sender]
      const teks = `*Profile @${m.sender.split('@')[0]}* :\nUser Bot : ${user.includes(m.sender) ? 'True' : 'False'}\nUser : ${isVip ? 'VIP' : isPremium ? 'PREMIUM' : 'FREE'}\nLimit : ${infoUser.limit}\nMoney : ${infoUser ? infoUser.uang.toLocaleString('id-ID') : '0'}`
      await XliconBotInc.sendTextMentions(m.chat, teks, m)
    }
    
  }
}

module.exports = { commands, handler };
