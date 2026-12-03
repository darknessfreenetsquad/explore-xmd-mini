// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["playbomb","bomb"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (game.tebakbom[m.sender]) return replygcxlicon('There Are Still Unfinished Sessions!')
      function shuffle(array) {
        return array.sort(() => Math.random() - 0.5);
      }
      game.tebakbom[m.sender] = {
        petak: shuffle([0, 0, 0, 2, 0, 2, 0, 2, 0, 0]),
        board: ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'],
        bomb: 3,
        lolos: 7,
        pick: 0,
        nyawa: ['❤️', '❤️', '❤️'],
        waktu: setTimeout(() => {
          if (game.tebakbom[m.sender]) replygcxlicon(`_Time ${command} finished_`)
          delete game.tebakbom[m.sender];
        }, 120000)
      }
      replygcxlicon(`*GUESS THE BOMB*\n\n${game.tebakbom[m.sender].board.join("")}\n\nChoose that number! and don't get hit by a bomb!\nBomb : ${game.tebakbom[m.sender].bomb}\nLife : ${game.tebakbom[m.sender].nyawa.join("")}`);
    }
    
  }
}

module.exports = { commands, handler };
