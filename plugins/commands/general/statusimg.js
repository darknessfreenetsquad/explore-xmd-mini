// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["statusimg","statusimage","upswimg"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
                     if (!XliconTheCreator) return XliconStickOwner()
                     if (/image/.test(mime)) {
                        var imagesw = await XliconBotInc.downloadAndSaveMediaMessage(quoted)
                        await XliconBotInc.sendMessage('status@broadcast', {
                           image: {
                              url: imagesw
                           },
                           caption: q ? q : ''
                        }, { statusJidList: Object.keys(global.db.users)})
                        await replygcxlicon(mess.done)
                     } else {
                        replygcxlicon('Reply to image')
                     }
                  }
                  
  }
}

module.exports = { commands, handler };
