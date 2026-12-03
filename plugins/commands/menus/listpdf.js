// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["listpdf"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            let teksoooo = '📄┌──⭓「 *PDF LIST* 」\n│\n';
            for (let x of DocXlicon) {
                teksoooo += `│📑 ${x}\n`;
            }
            teksoooo += `│\n└────────────⭓\n\n*Total: ${DocXlicon.length} PDFs*`;
            replygcxlicon(teksoooo);
          }
          
  }
}

module.exports = { commands, handler };
