// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["stickcuddle"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    axios.get(`https://api.waifu.pics/sfw/cuddle`)
    .then(({data}) => {
    XliconBotInc.sendImageAsSticker(m.chat, data.url, m, { packname: global.packname, author: global.author })
    })
    }
    
  }
}

module.exports = { commands, handler };
