// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["addapk"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            if (!XliconTheCreator) return XliconStickOwner();
          
            if (args.length < 1) return replygcxlicon('📱 What is the name of the apk?');
            let teks = `${text}`;
            {
                if (ApkXlicon.includes(teks)) return replygcxlicon("❌ This name is already in use");
                let delb = await XliconBotInc.downloadAndSaveMediaMessage(quoted);
                ApkXlicon.push(teks);
                await fsx.copy(delb, `./XliconMedia/apk/${teks}.apk`);
                fs.writeFileSync('./XliconMedia/database/apk.json', JSON.stringify(ApkXlicon));
                fs.unlinkSync(delb);
                replygcxlicon(`✅ Successfully added apk\nTo Check type ${prefix}listapk`);
            }
          }
          
  }
}

module.exports = { commands, handler };
