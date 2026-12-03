// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["addvideo"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            if (!XliconTheCreator) return XliconStickOwner();
            if (args.length < 1) return replygcxlicon('🎥 Please provide the video name.');
            if (VideoXlicon.includes(q)) return replygcxlicon("❌ The name is already in use.");
          
            let delb = await XliconBotInc.downloadAndSaveMediaMessage(quoted);
            VideoXlicon.push(q);
            await fsx.copy(delb, `./XliconMedia/video/${q}.mp4`);
            fs.writeFileSync('./XliconMedia/database/xliconvideo.json', JSON.stringify(VideoXlicon));
            fs.unlinkSync(delb);
          
            replygcxlicon(`✅ Success adding video\nCheck by typing ${prefix}listvideo`);
          }
          
  }
}

module.exports = { commands, handler };
