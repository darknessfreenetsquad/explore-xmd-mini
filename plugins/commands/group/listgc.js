// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["listgc"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
              if (!XliconTheCreator) return XliconStickOwner()
              let anu = await store.chats.all().filter(v => v.id.endsWith('@g.us')).map(v => v.id)
              let teks = `⬣ *LIST GROUP CHAT*\n\nTotal Group : ${anu.length} Group\n\n`
              for (let i of anu) {
                let metadata = await XliconBotInc.groupMetadata(i)
                teks += `${setv} *Name :* ${metadata.subject}\n${setv} *Admin :* ${metadata.owner ? `@${metadata.owner.split('@')[0]}` : '-' }\n${setv} *ID :* ${metadata.id}\n${setv} *Made :* ${moment(metadata.creation * 1000).tz('Asia/Karachi').format('DD/MM/YYYY HH:mm:ss')}\n${setv} *Member :* ${metadata.participants.length}\n\n=====================\n\n`
              }
              XliconBotInc.sendTextMentions(m.chat, teks, m)
            }
            
  }
}

module.exports = { commands, handler };
