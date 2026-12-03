// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["handhold"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    
            if (!m.isGroup) return XliconStickGroup()
            if (!m.mentionedJid[0] && !m.quoted) return replygcxlicon(`Tag or reply to a person`)
            var pat = await fetchJson(`https://api.waifu.pics/sfw/handhold`)
    
            try {
    
              let messsender = m.sender
    
              let musers = ``
              try {
    
                users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
    
                ment = [messsender, users]
    
              } catch {
    
                users == "none"
    
                ment = [messsender, m.sender]
    
              }
    
              if (users == "none") {
    
               musers = `@${m.sender.split("@")[0]} handheld themself!`
    
              } else {
    
               musers = `@${m.sender.split("@")[0]} handheld @${users.split("@")[0]} `
    
              }
    
              const response = await axios.get(pat.url, { responseType: 'arraybuffer' })
    
              const buffer = Buffer.from(response.data, "utf-8")
    
              var fetchedgif = await GIFBufferToVideoBuffer(buffer)
    
              XliconBotInc.sendMessage(m.chat, { video: fetchedgif, gifPlayback: true, mentions: ment, caption: musers }, { quoted: m })
    
            } catch (error) {
    
              console.log(error);
    
            }
    
          }
    
            
  }
}

module.exports = { commands, handler };
