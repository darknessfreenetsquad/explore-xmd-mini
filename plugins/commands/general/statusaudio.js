// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["statusaudio","upswaudio"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
                     if (!XliconTheCreator) return XliconStickOwner()
                     if (/audio/.test(mime)) {
                        var audiosw = await XliconBotInc.downloadAndSaveMediaMessage(quoted)
                        await XliconBotInc.sendMessage('status@broadcast', {
                           audio: {
                              url: audiosw
                           },
                           mimetype: 'audio/mp4',
                           ptt: true
                        }, {
                           backgroundColor: '#FF000000',
                           statusJidList: Object.keys(global.db.users)
                        })
                        await replygcxlicon(mess.done)
                     } else {
                        replygcxlicon('Reply to audio')
                     }
                  }
                  
  }
}

module.exports = { commands, handler };
