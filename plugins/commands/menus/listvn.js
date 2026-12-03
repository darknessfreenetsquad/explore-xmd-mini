// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["listvn"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            let teks = '🎵┌──⭓「 *VN List* 」\n│\n';
            for (let x of VoiceNoteXlicon) {
                teks += `│🎶 ${x}\n`;
            }
            teks += `│\n└────────────⭓\n\n*Totally there are: ${VoiceNoteXlicon.length}*`;
            replygcxlicon(teks);
          }
          
  }
}

module.exports = { commands, handler };
