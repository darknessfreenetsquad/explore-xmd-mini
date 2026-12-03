// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["delvn"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            if (!XliconTheCreator) return XliconStickOwner();
            if (args.length < 1) return replygcxlicon('❌ Enter the vn name');
            if (!VoiceNoteXlicon.includes(q)) return replygcxlicon("❌ The name does not exist in the database");
            let wanu = VoiceNoteXlicon.indexOf(q);
            VoiceNoteXlicon.splice(wanu, 1);
            fs.writeFileSync('./XliconMedia/database/xliconvn.json', JSON.stringify(VoiceNoteXlicon));
            fs.unlinkSync(`./XliconMedia/audio/${q}.mp3`);
            replygcxlicon(`✅ Success deleting vn ${q}`);
          }
          
  }
}

module.exports = { commands, handler };
