// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["addvn"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            if (!XliconTheCreator) return XliconStickOwner();
            if (args.length < 1) return replygcxlicon('🎵 What’s the audio name?');
            if (VoiceNoteXlicon.includes(q)) return replygcxlicon("❌ The name is already in use");
            let delb = await XliconBotInc.downloadAndSaveMediaMessage(quoted);
            VoiceNoteXlicon.push(q);
            await fsx.copy(delb, `./XliconMedia/audio/${q}.mp3`);
            fs.writeFileSync('./XliconMedia/database/xliconvn.json', JSON.stringify(VoiceNoteXlicon));
            fs.unlinkSync(delb);
            replygcxlicon(`✅ Success Adding Audio\nCheck by typing ${prefix}listvn`);
          }
          
  }
}

module.exports = { commands, handler };
