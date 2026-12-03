// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["listimage"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            let teks = '🖼️┌──⭓「 *Image List* 」\n│\n';
            for (let x of ImageXlicon) {
                teks += `│🖼️ ${x}\n`;
            }
            teks += `│\n└────────────⭓\n\n*Totally there are: ${ImageXlicon.length}*`;
            replygcxlicon(teks);
          }
          
  }
}

module.exports = { commands, handler };
