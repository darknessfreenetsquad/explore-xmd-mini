// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["listmsg"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            let seplit = Object.entries(global.db.database).map(([nama, isi]) => { return { nama, ...isi } });
            let teks = '📜「 *LIST DATABASE* 」\n\n';
            
            for (let i of seplit) {
                teks += `${setv} *Name:* ${i.nama}\n${setv} *Type:* ${getContentType(i.message)?.replace(/Message/i, '')}\n────────────────────────\n\n`;
            }
            
            replygcxlicon(teks);
          }
          
  }
}

module.exports = { commands, handler };
