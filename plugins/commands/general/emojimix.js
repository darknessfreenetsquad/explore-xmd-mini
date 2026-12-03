// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["emojimix"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
                    let [emoji1, emoji2] = text.split`+`
                    if (!emoji1) return replygcxlicon(`Example : ${prefix + command} 😅+🤔`)
                    if (!emoji2) return replygcxlicon(`Example : ${prefix + command} 😅+🤔`)
                    await XliconStickWait()
                    let anu = await fetchJson(`https://tenor.googleapis.com/v2/featured?key=${process.env.TENOR_API_KEY || ''}&contentfilter=high&media_filter=png_transparent&component=proactive&collection=emoji_kitchen_v5&q=${encodeURIComponent(emoji1)}_${encodeURIComponent(emoji2)}`)
                    for (let res of anu.results) {
                        let encmedia = await XliconBotInc.sendImageAsSticker(m.chat, res.url, m, {
                            packname: global.packname,
                            author: global.author,
                            categories: res.tags
                        })
                    }
                }
                
  }
}

module.exports = { commands, handler };
