// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["addsticker"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            if (!XliconTheCreator) return XliconStickOwner();
            if (args.length < 1) return replygcxlicon('💬 What’s the sticker name?');
            if (StickerXlicon.includes(q)) return replygcxlicon("❌ The name is already in use");
            let delb = await XliconBotInc.downloadAndSaveMediaMessage(quoted);
            StickerXlicon.push(q);
            await fsx.copy(delb, `./XliconMedia/sticker/${q}.webp`);
            fs.writeFileSync('./XliconMedia/database/xliconsticker.json', JSON.stringify(StickerXlicon));
            fs.unlinkSync(delb);
            replygcxlicon(`✅ Success Adding Sticker\nCheck by typing ${prefix}liststicker`);
          }
          
  }
}

module.exports = { commands, handler };
