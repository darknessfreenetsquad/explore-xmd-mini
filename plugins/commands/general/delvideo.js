// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["delvideo"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            if (!XliconTheCreator) return XliconStickOwner();
            if (args.length < 1) return replygcxlicon('❌ Enter the video name.');
            if (!VideoXlicon.includes(q)) return replygcxlicon("❌ The name does not exist in the database.");
          
            let wanu = VideoXlicon.indexOf(q);
            VideoXlicon.splice(wanu, 1);
            fs.writeFileSync('./XliconMedia/database/xliconvideo.json', JSON.stringify(VideoXlicon));
            fs.unlinkSync(`./XliconMedia/video/${q}.mp4`);
          
            replygcxlicon(`✅ Success deleting video: ${q}`);
          }
          
  }
}

module.exports = { commands, handler };
