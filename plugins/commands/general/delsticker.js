// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["delsticker"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            if (!XliconTheCreator) return XliconStickOwner();
            if (args.length < 1) return replygcxlicon('❌ Enter the sticker name');
            if (!StickerXlicon.includes(q)) return replygcxlicon("❌ The name does not exist in the database");
            let wanu = StickerXlicon.indexOf(q);
            StickerXlicon.splice(wanu, 1);
            fs.writeFileSync('./XliconMedia/database/xliconsticker.json', JSON.stringify(StickerXlicon));
            fs.unlinkSync(`./XliconMedia/sticker/${q}.webp`);
            replygcxlicon(`✅ Success deleting sticker ${q}`);
          }
          
  }
}

module.exports = { commands, handler };
