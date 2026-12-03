// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["listowner"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    let teks = '┌──⭓「 *List Owner* 」\n│\n';
          for (let x of owner) {
              teks += `│👑 ${x}\n`;
          }
          teks += `│\n└────────────⭓\n\n*Total Owners: ${owner.length}*`;
          
          replygcxlicon(teks);
          
  }
}

module.exports = { commands, handler };
