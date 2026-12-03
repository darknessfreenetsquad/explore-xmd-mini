// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["confes","confess","menfes","menfess"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    				if (m.isGroup) return XliconStickPrivate();
    				if (game.menfes[m.sender]) return replygcxlicon(`You're In Session ${command}!`)
    				if (!text) return replygcxlicon(`Example : ${prefix + command} 91xxxx|Fake name`)
    				let [teks1, teks2] = text.split`|`
    				if (!isNaN(teks1) && !teks1.startsWith('0') && teks1) {
    					const tujuan = teks1.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
    					const onWa = await XliconBotInc.onWhatsApp(tujuan)
    					if (!onWa.length > 0) return replygcxlicon('This number is not registered on WhatsApp!')
    					game.menfes[m.sender] = {
    						tujuan: tujuan,
    						nama: teks2,
    						waktu: setTimeout(() => {
    							if (game.menfes[m.sender]) replygcxlicon(`_Time ${command} finished_`)
    							delete game.menfes[m.sender];
    						}, 600000)
    					};
    					game.menfes[tujuan] = {
    						tujuan: m.sender,
    						nama: 'Recipient',
    						waktu: setTimeout(() => {
    							if (game.menfes[tujuan]) XliconBotInc.sendMessage(tujuan, { text: `_Time ${command} finished_` });
    							delete game.menfes[tujuan];
    						}, 600000)
    					};
    					XliconBotInc.sendMessage(tujuan, { text: `_${command} connected_\n*Note :* if you want to end, type _*${prefix}del${command}*_` });
    					replygcxlicon(`_Start ${command}..._\n*Please start sending messages/media*\n*Duration ${command} only for 10 minutes*\n*Note :* if you want to end, type _*${prefix}del${command}*_`)
    				} else {
    					replygcxlicon(`Enter the number!\nExample : ${prefix + command} 91xxxx|Fake name`)
    				}
    			}
    			
  }
}

module.exports = { commands, handler };
