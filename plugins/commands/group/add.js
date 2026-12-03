// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["add"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    				if (!m.isGroup) return XliconStickGroup()
    				if (!m.isAdmin) return XliconStickAdmin()
    				if (!m.isBotAdmin) return XliconStickBotAdmin()
    				if (!text && !m.quoted) {
    					replygcxlicon(`EXAMPLE: ${prefix + command} 91xxx`)
    				} else {
    					const numbersOnly = text ? text.replace(/\D/g, '') + '@s.whatsapp.net' : m.quoted?.sender
    					try {
    						await XliconBotInc.groupParticipantsUpdate(m.chat, [numbersOnly], 'add').then(async (res) =>{
    							for (let i of res) {
    								let invv = await XliconBotInc.groupInviteCode(m.chat)
    								if (i.status == 408) return replygcxlicon('User Just Left This Group!')
    								if (i.status == 401) return replygcxlicon('User Blocked The Bot!')
    								if (i.status == 409) return replygcxlicon('User has joined!')
    								if (i.status == 500) return replygcxlicon('Group Full!')
    								if (i.status == 403) {
    									await XliconBotInc.sendMessage(m.chat, { text: `@${numbersOnly.split('@')[0]} Cannot Be Added\n\nBecause Target Private\n\nInvitations will be sent to\n-> wa.me/${numbersOnly.replace(/\D/g, '')}\nVia Private Chat`, mentions: [numbersOnly] }, { quoted : m })
    									await XliconBotInc.sendMessage(`${numbersOnly ? numbersOnly : '916909137213@s.whatsapp.net'}`, { text: `${'https://chat.whatsapp.com/' + invv}\n------------------------------------------------------\n\nAdmin: wa.me/${m.sender}\nInvite you to this group\nPlease enter if you wish🙇`, detectLink: true, mentions: [numbersOnly] }, { quoted : floc2 }).catch((err) => replygcxlicon('Failed to Send Invitation!'))
    								} else {
    									replygcxlicon('Success!!')
    								}
    							}
    						})
    					} catch (e) {
    						replygcxlicon('Failed to Add User')
    					}
    				}
    			}
    			
  }
}

module.exports = { commands, handler };
