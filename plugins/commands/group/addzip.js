// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["addzip"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            if (!XliconTheCreator) return XliconStickOwner();
            if (args.length < 1) return replygcxlicon('📦 What’s the zip name?');
            let teks = `${text}`;
            {
                if (ZipXlicon.includes(teks)) return replygcxlicon("❌ This name is already in use");
                let delb = await XliconBotInc.downloadAndSaveMediaMessage(quoted);
                ZipXlicon.push(teks);
                await fsx.copy(delb, `./XliconMedia/zip/${teks}.zip`);
                fs.writeFileSync('./XliconMedia/database/zip.json', JSON.stringify(ZipXlicon));
                fs.unlinkSync(delb);
                replygcxlicon(`✅ Success Adding Zip\nTo check type ${prefix}listzip`);
            }
          }
          
  }
}

module.exports = { commands, handler };
