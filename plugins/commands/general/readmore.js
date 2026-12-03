// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["readmore"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    	let [l, r] = text.split`|`
        if (!l) l = ''
        if (!r) r = ''
        XliconBotInc.sendMessage(m.chat, {text: l + readmore + r}, {quoted: m})
    }
    
  }
}

module.exports = { commands, handler };
