// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["mathquiz","math"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      const { genMath, modes } = require('../lib/math');
    const axios = require('axios');
      const inputMode = ['noob', 'easy', 'medium', 'hard','extreme','impossible','impossible2'];
      if (!text) return replygcxlicon(`Mode: ${Object.keys(modes).join(' | ')}\nContoh penggunaan: ${prefix}math medium`)
      if (!inputMode.includes(text.toLowerCase())) return replygcxlicon('Mode not found!')
      if (game.kuismath.hasOwnProperty(m.sender.split('@')[0])) return replygcxlicon('There Are Still Unfinished Sessions!')
      let result = await genMath(text.toLowerCase())
      replygcxlicon(`*Berapa hasil dari: ${result.soal.toLowerCase()}*?\n\nTime: ${(result.waktu / 1000).toFixed(2)} detik`).then(() => {
        game.kuismath[m.sender.split('@')[0]] = {
          jawaban: result.jawaban,
          mode: text.toLowerCase()
        }
      })
      await sleep(result.waktu)
      if (game.kuismath.hasOwnProperty(m.sender.split('@')[0])) {
        replygcxlicon('Time has run out\nAnswer: ' + game.kuismath[m.sender.split('@')[0]].jawaban)
        delete game.kuismath[m.sender.split('@')[0]]
      }
    }
    
  }
}

module.exports = { commands, handler };
