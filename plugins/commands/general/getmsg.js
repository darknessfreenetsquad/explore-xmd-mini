// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["getmsg"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            if (!text) return replygcxlicon(`💡 Example: ${prefix + command} file name\n\nYou can view the list of messages with ${prefix}listmsg`);
            
            let msgs = global.db.database;
            if (!(text.toLowerCase() in msgs)) return replygcxlicon(`❌ '${text}' not found in the message list`);
            
            await XliconBotInc.relayMessage(m.chat, msgs[text.toLowerCase()], {});
          }
          
  }
}

module.exports = { commands, handler };
