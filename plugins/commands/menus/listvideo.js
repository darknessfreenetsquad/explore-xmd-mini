// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["listvideo"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            let teks = '🎬┌──⭓「 *Video List* 」\n│\n';
            for (let x of VideoXlicon) {
                teks += `│📹 ${x}\n`;
            }
            teks += `│\n└────────────⭓\n\n*Total: ${VideoXlicon.length} videos*`;
            replygcxlicon(teks);
          }
          
  }
}

module.exports = { commands, handler };
