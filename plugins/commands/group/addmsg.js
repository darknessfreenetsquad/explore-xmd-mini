// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["addmsg"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            if (!XliconTheCreator) return XliconStickOwner();
            if (!m.quoted) return replygcxlicon('🔄 Please reply to the message you want to save in the database');
            if (!text) return replygcxlicon(`💡 Example: ${prefix + command} file name`);
            
            let msgs = global.db.database;
            if (text.toLowerCase() in msgs) return replygcxlicon(`❌ '${text}' is already registered in the message list`);
            
            msgs[text.toLowerCase()] = m.quoted;
            delete msgs[text.toLowerCase()].chat;
            
            replygcxlicon(`✅ Successfully added the message to the message list as '${text}'\nAccess it with ${prefix}getmsg ${text}\nView the list of messages with ${prefix}listmsg`);
          }
          
  }
}

module.exports = { commands, handler };
