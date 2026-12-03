// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["store","shop","list"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    let teks = '┌──⭓「 *LIST STORE* 」\n│\n'
    for (let x of db_respon_list) {
    teks += `│⭔ ${x.key}\n`
    }
    teks += `│\n└────────────⭓\n\n`
    replygcxlicon(teks)
    }
    
  }
}

module.exports = { commands, handler };
