// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["liststicker"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            let teks = '💬┌──⭓「 *Sticker List* 」\n│\n';
            for (let x of StickerXlicon) {
                teks += `│💥 ${x}\n`;
            }
            teks += `│\n└────────────⭓\n\n*Totally there are: ${StickerXlicon.length}*`;
            replygcxlicon(teks);
          }
          
  }
}

module.exports = { commands, handler };
