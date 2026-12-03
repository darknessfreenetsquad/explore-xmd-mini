// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["suitpvp","suit"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      let poin = 10
      let poin_lose = 10
      let timeout = 60000
      if (Object.values(game.suit).find(roof => roof.id.startsWith('suit') && [roof.p, roof.p2].includes(m.sender))) replygcxlicon(`Finish your previous suit`)
      if (m.mentionedJid[0] === m.sender) return replygcxlicon(`Can't play with myself !`)
      if (!m.mentionedJid[0]) return replygcxlicon(`_Who do you want to challenge?_\nTag the person..\n\nExample : ${prefix}suit @${owner[0]}`, m.chat, { mentions: [owner[1] + '@s.whatsapp.net'] })
      if (Object.values(game.suit).find(roof => roof.id.startsWith('suit') && [roof.p, roof.p2].includes(m.mentionedJid[0]))) return replygcxlicon(`The person you are challenging is playing suit with someone else :(`)
      let id = 'suit_' + new Date() * 1
      let caption = `_*SUIT PvP*_\n\n@${m.sender.split`@`[0]} challenge @${m.mentionedJid[0].split`@`[0]} to play suits\n\nPlease @${m.mentionedJid[0].split`@`[0]} to type accept/reject`
      game.suit[id] = {
        chat: replygcxlicon(caption),
        id: id,
        p: m.sender,
        p2: m.mentionedJid[0],
        status: 'wait',
        waktu: setTimeout(() => {
          if (game.suit[id]) replygcxlicon(`_Suit time is up_`)
          delete game.suit[id]
        }, 60000), poin, poin_lose, timeout
      }
    }
    
  }
}

module.exports = { commands, handler };
