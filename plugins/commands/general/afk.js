// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["afk"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    				let user = global.db.users[m.sender]
    				user.afkTime = + new Date
    				user.afkReason = text
    				replygcxlicon(`@${m.sender.split('@')[0]} Been Afk ${text ? ': ' + text : ''}`)
    			}
    			
  }
}

module.exports = { commands, handler };
