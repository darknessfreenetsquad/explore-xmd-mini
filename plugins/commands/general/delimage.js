// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["delimage"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            if (!XliconTheCreator) return XliconStickOwner();
            if (args.length < 1) return replygcxlicon('❌ Enter the image name.');
            if (!ImageXlicon.includes(q)) return replygcxlicon("❌ The name does not exist in the database.");
          
            let wanu = ImageXlicon.indexOf(q);
            ImageXlicon.splice(wanu, 1);
            fs.writeFileSync('./XliconMedia/database/xliconimage.json', JSON.stringify(ImageXlicon));
            fs.unlinkSync(`./XliconMedia/image/${q}.jpg`);
          
            replygcxlicon(`✅ Success deleting image: ${q}`);
          }
          
  }
}

module.exports = { commands, handler };
