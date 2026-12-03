// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["toonce","toviewonce"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
                    if (!m.quoted) return replygcxlicon(`Reply Image/Video`)
                    await XliconStickWait()
                    if (/image/.test(mime)) {
                        anuan = await XliconBotInc.downloadAndSaveMediaMessage(quoted)
                        XliconBotInc.sendMessage(m.chat, {
                            image: {
                                url: anuan
                            },
                            caption: mess.done,
                            fileLength: "999",
                            viewOnce: true
                        }, {
                            quoted: m
                        })
                    } else if (/video/.test(mime)) {
                        anuanuan = await XliconBotInc.downloadAndSaveMediaMessage(quoted)
                        XliconBotInc.sendMessage(m.chat, {
                            video: {
                                url: anuanuan
                            },
                            caption: mess.done,
                            fileLength: "99999999",
                            viewOnce: true
                        }, {
                            quoted: m
                        })
                    } else if (/audio/.test(mime)) {
                       bebasap = await XliconBotInc.downloadAndSaveMediaMessage(quoted)
                       XliconBotInc.sendMessage(m.chat, {
                         audio: {
                            url: bebasap
                         },
                         mimetype: 'audio/mpeg',
                         ptt: true,
                         viewOnce: true
                       })
                    }
                }
            
                
  }
}

module.exports = { commands, handler };
