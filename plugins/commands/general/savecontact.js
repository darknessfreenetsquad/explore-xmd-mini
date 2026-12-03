// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["savecontact","svcontact"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
                            if (!m.isGroup) return XliconStickGroup()
                            if (!(m.isAdmin || XliconTheCreator)) return XliconStickAdmin()
                            let cmiggc = await XliconBotInc.groupMetadata(m.chat)
                            let orgiggc = participants.map(a => a.id)
                            vcard = ''
                            noPort = 0
                            for (let a of cmiggc.participants) {
                                vcard += `BEGIN:VCARD\nVERSION:3.0\nFN:[${noPort++}] +${a.id.split("@")[0]}\nTEL;type=CELL;type=VOICE;waid=${a.id.split("@")[0]}:+${a.id.split("@")[0]}\nEND:VCARD\n`
                            }
                            let nmfilect = './contacts.vcf'
                            replygcxlicon('\nBe patient bro, saving... '+cmiggc.participants.length+' contact')
                            require('fs').writeFileSync(nmfilect, vcard.trim())
                            await sleep(2000)
                            XliconBotInc.sendMessage(m.chat, {
                                document: require('fs').readFileSync(nmfilect), mimetype: 'text/vcard', fileName: 'Contact.vcf', caption: '\nSucceed\nGroup: *'+cmiggc.subject+'*\nContact: *'+cmiggc.participants.length+'*'
                            }, {ephemeralExpiration: 86400, quoted: m})
                            require('fs').unlinkSync(nmfilect)
                            }
                            
  }
}

module.exports = { commands, handler };
