// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["gura","gurastick"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      var ano = await fetchJson('https://raw.githubusercontent.com/DGXeon/XeonMedia/main/gura')
      var wifegerak = ano.split('\n')
      var wifegerakx = wifegerak[Math.floor(Math.random() * wifegerak.length)]
      encmedia = await XliconBotInc.sendImageAsSticker(m.chat, wifegerakx, m, { packname: global.packname, author: global.author, })
      
      }
      
  }
}

module.exports = { commands, handler };
