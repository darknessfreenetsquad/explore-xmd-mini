// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["ttc","ttt","tictactoe"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      let TicTacToe = require('../lib/tictactoe');
      if (Object.values(game.tictactoe).find(room => room.id.startsWith('tictactoe') && [room.game.playerX, room.game.playerO].includes(m.sender))) return replygcxlicon(`You are still in the game!\nType *${prefix}del${command}* If you want to end the session`);
      let room = Object.values(game.tictactoe).find(room => room.state === 'WAITING' && (text ? room.name === text : true))
      if (room) {
        replygcxlicon('Partner found!')
        room.o = m.chat
        room.game.playerO = m.sender
        room.state = 'PLAYING'
        let arr = room.game.render().map(v => {
          return {X: '❌',O: '⭕',1: '1️⃣',2: '2️⃣',3: '3️⃣',4: '4️⃣',5: '5️⃣',6: '6️⃣',7: '7️⃣',8: '8️⃣',9: '9️⃣'}[v]
        })
        let str = `Room ID: ${room.id}\n\n${arr.slice(0, 3).join('')}\n${arr.slice(3, 6).join('')}\n${arr.slice(6).join('')}\n\nWaiting @${room.game.currentTurn.split('@')[0]}\n\nType *surrender* to give up and admit defeat`
        if (room.x !== room.o) await XliconBotInc.sendMessage(room.x, { texr: str, mentions: parseMention(str) }, { quoted: m })
        await XliconBotInc.sendMessage(room.o, { text: str, mentions: parseMention(str) }, { quoted: m })
      } else {
        room = {
          id: 'tictactoe-' + (+new Date),
          x: m.chat,
          o: '',
          game: new TicTacToe(m.sender, 'o'),
          state: 'WAITING',
          waktu: setTimeout(() => {
            if (game.tictactoe[roomnya.id]) replygcxlicon(`_Time ${command} finished_`)
            delete game.tictactoe[roomnya.id]
          }, 300000)
        }
        if (text) room.name = text
        XliconBotInc.sendMessage(m.chat, { text: 'Waiting for partner' + (text ? ` type the command below ${prefix}${command} ${text}` : ''), mentions: m.mentionedJid }, { quoted: m })
        game.tictactoe[room.id] = room
      }
    }
    
  }
}

module.exports = { commands, handler };
