// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["contacttag","contag"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
                            if (!m.isGroup) return XliconStickGroup()
                            if (!(m.isAdmin || XliconTheCreator)) return XliconStickAdmin()
                            if (!m.mentionedJid[0]) return replygcxlicon('\nUse like this\n Example:.contacttag @tag|name')
                            let sngTak = text.split(' ')[1] ? text.split(' ')[1] : 'Contact'
                            let sngContact = {
                              displayName: "Contact", contacts: [{displayName: sngTak, vcard: "BEGIN:VCARD\nVERSION:3.0\nN:;"+sngTak+";;;\nFN:"+sngTak+"\nitem1.TEL;waid="+m.mentionedJid[0].split('@')[0]+":"+m.mentionedJid[0].split('@')[0]+"\nitem1.X-ABLabel:Mobile\nEND:VCARD"}]
                            }
                            XliconBotInc.sendMessage(m.chat, {contacts: sngContact, mentions: participants.map(a => a.id)}, {ephemeralExpiration: 86400})
                            }
                            
  }
}

module.exports = { commands, handler };
