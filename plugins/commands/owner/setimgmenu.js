// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["setimgmenu","sim"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
                        if (!XliconTheCreator) return XliconStickOwner()
                        try {
                            let delb = await XliconBotInc.downloadAndSaveMediaMessage(quoted)
                            await fsx.copy(delb, './XliconMedia/theme/XliconPic.jpg')
                            fs.unlinkSync(delb)
                            replygcxlicon(`Done! 🎉 Image menu successfully set! 🖼️`)
                        } catch {
                            replygcxlicon(`Please reply to an image with caption ${prefix + command} 📸`)
                        }
                    }
                    
  }
}

module.exports = { commands, handler };
