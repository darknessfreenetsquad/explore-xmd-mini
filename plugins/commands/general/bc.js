// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["bc","broadcast"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
                     if (!XliconTheCreator) return XliconStickOwner()
                     if (!text) return replygcxlicon('Text?')
                     let teksnya = `${text}\n\n\n\nDate: ${xdate} ${xtime}`
                     for (let i of Object.keys(global.db.users)) {
                     await sleep(1500)
                        if (/image/.test(mime)) {
                           var media = await quoted.download()
                           await XliconBotInc.sendMessage(i, { 
                              image:media,
                              caption: teksnya
                           })
                        } else if (/video/.test(mime)) {
                           var media = await quoted.download()
                           await XliconBotInc.sendMessage(i, {
                              video: media,
                              caption: teksnya
                           })
                        } else if (text) {
                           await XliconBotInc.sendMessage(i, {
                              text: teksnya
                           })
                        }
                     }
                     replygcxlicon(`Success ${command} To ${Object.keys(global.db.users).length} Users`)
                  }
                  
  }
}

module.exports = { commands, handler };
