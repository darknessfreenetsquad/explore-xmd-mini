// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["statusvideo","upswvideo"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
                     if (!XliconTheCreator) return XliconStickOwner()
                     if (/video/.test(mime)) {
                        var videosw = await XliconBotInc.downloadAndSaveMediaMessage(quoted)
                        await XliconBotInc.sendMessage('status@broadcast', {
                           video: {
                              url: videosw
                           },
                           caption: q ? q : ''
                        }, { statusJidList: Object.keys(global.db.users) })
                        await replygcxlicon(mess.done)
                     } else {
                        replygcxlicon('Reply to video')
                     }
                  }
                  
  }
}

module.exports = { commands, handler };
