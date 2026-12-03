// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["listpc"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
              if (!XliconTheCreator) return XliconStickOwner()
              let anu = await store.chats.all().filter(v => v.id.endsWith('.net')).map(v => v.id)
              let teks = `⬣ *LIST PERSONAL CHAT*\n\nTotal Chat : ${anu.length} Chat\n\n`
              for (let i of anu) {
                let nama = store.messages[i].array[0].pushName
                teks += `${setv} *Name :* ${nama}\n${setv} *User :* @${i.split('@')[0]}\n${setv} *Chat :* https://wa.me/${i.split('@')[0]}\n\n=====================\n\n`
              }
              XliconBotInc.sendTextMentions(m.chat, teks, m)
            }
            
  }
}

module.exports = { commands, handler };
