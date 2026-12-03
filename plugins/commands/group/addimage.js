// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["addimage"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            if (!XliconTheCreator) return XliconStickOwner();
            if (args.length < 1) return replygcxlicon('🖼️ Please provide the image name.');
            if (ImageXlicon.includes(q)) return replygcxlicon("❌ The name is already in use.");
          
            let delb = await XliconBotInc.downloadAndSaveMediaMessage(quoted);
            ImageXlicon.push(q);
            await fsx.copy(delb, `./XliconMedia/image/${q}.jpg`);
            fs.writeFileSync('./XliconMedia/database/xliconimage.json', JSON.stringify(ImageXlicon));
            fs.unlinkSync(delb);
          
            replygcxlicon(`✅ Success adding image\nCheck by typing ${prefix}listimage`);
          }
          
  }
}

module.exports = { commands, handler };
