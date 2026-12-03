// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["delmsg","deletemsg"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    		if (!XliconTheCreator) return XliconStickOwner()
    	        let msgs = global.db.database
    	        if (!(text.toLowerCase() in msgs)) return replygcxlicon(`'${text}' not listed in the message list`)
    		delete msgs[text.toLowerCase()]
    		replygcxlicon(`Successfully deleted '${text}' from the message list`)
                }
    	    
  }
}

module.exports = { commands, handler };
