// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["smeta"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    if (!/webp/.test(mime)) return replygcxlicon('Reply sticker!')
      var stiker = false
        try {
            let [packname, ...author] = q.split('|')
                //var author = (author  []).join('|')
                    let mime = m.quoted.mimetype || ''
                            //let img = await q.download()
                                let img = await XliconBotInc.downloadAndSaveMediaMessage(quoted, makeid(5))
                                    if (!img) return replygcxlicon('Reply a sticker!')
                                        var stiker = await addExifAvatar(img, `Made by`, `Cheems Bot`)
                                          } catch (e) {
                                              console.error(e)
                                                  if (Buffer.isBuffer(e)) stiker = e
                                                    } finally {
                                                        if (stiker) XliconBotInc.sendMessage(m.chat, {
                                                              sticker: stiker
                                                                  }, {
                                                                        quoted: m
                                                                            })
                                                                                else return replygcxlicon('reply sticker')
                                                                                  }
                                                                                  }       
                                                                                  
  }
}

module.exports = { commands, handler };
