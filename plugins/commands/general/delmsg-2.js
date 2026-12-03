// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["delmsg","deletemsg"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            if (!XliconTheCreator) return XliconStickOwner();
            if (!text) return replygcxlicon('❌ What is the name of the message you want to delete?');
            
            let msgs = global.db.database;
            if (text == 'allmsg') {
                global.db.database = {};
                replygcxlicon('🧹 Successfully deleted all messages from the message list');
            } else {
                if (!(text.toLowerCase() in msgs)) return replygcxlicon(`❌ '${text}' not found in the message list`);
                delete msgs[text.toLowerCase()];
                replygcxlicon(`✅ Successfully deleted '${text}' from the message list`);
            }
          }
          
  }
}

module.exports = { commands, handler };
