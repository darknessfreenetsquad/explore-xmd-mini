// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["delconfes","delconfess","delmenfes","delmenfess"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    				if (!game.menfes[m.sender]) return replygcxlicon(`You Are Not In ${command.split('del')[1]} session!`)
    				let anu = game.menfes[m.sender]
    				XliconBotInc.sendMessage(anu.tujuan, { text: `Chat Ended By ${anu.nama ? anu.nama : 'Somebody'}` })
    				replygcxlicon(`Successfully Ends Session ${command.split('del')[1]}!`)
    				delete game.menfes[anu.tujuan];
    				delete game.menfes[m.sender];
    			}
    			
  }
}

module.exports = { commands, handler };
