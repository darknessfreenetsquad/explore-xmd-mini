// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["setvidmenu","svm","setvgifmenu","sgm"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
                        if (!XliconTheCreator) return XliconStickOwner()
                        try {
                            let delb = await XliconBotInc.downloadAndSaveMediaMessage(quoted)
                            await fsx.copy(delb, './XliconMedia/theme/Xlicon-Video.mp4')
                            fs.unlinkSync(delb)
                            replygcxlicon(`Done! 🎉 Video menu successfully set! 🎬`)
                        } catch {
                            replygcxlicon(`Please reply to a video with caption ${prefix + command} 🎥`)
                        }
                    }
                    
  }
}

module.exports = { commands, handler };
