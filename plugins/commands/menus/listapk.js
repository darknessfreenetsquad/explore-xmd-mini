// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["listapk"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            let teksoooooo = '📱┌──⭓「 *APK LIST* 」\n│\n';
            for (let x of ApkXlicon) {
                teksoooooo += `│📦 ${x}\n`;
            }
            teksoooooo += `│\n└────────────⭓\n\n*Total: ${ApkXlicon.length} APKs*`;
            replygcxlicon(teksoooooo);
          }
          
  }
}

module.exports = { commands, handler };
