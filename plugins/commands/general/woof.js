// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["woof","8ball","goose","gecg","feed","avatar","fox_girl","lizard","meow"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
                    axios.get(`https://nekos.life/api/v2/img/${command}`)
    .then(({data}) => {
    XliconBotInc.sendImageAsSticker(m.chat, data.url, m, { packname: global.packname, author: global.author })
    })
    }
    
  }
}

module.exports = { commands, handler };
