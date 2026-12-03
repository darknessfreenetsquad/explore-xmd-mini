// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["listonline","liston"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    				if (!m.isGroup) return XliconStickGroup()
    				let id = args && /\d+\-\d+@g.us/.test(args[0]) ? args[0] : m.chat
    				let online = [...Object.keys(store.presences[id]), botNumber]
    				await XliconBotInc.sendMessage(m.chat, { text: 'List Online:\n\n' + online.map(v => `${setv} @` + v.replace(/@.+/, '')).join`\n`, mentions: online }, { quoted: m }).catch((e) => replygcxlicon('Fail'))
    			}
    			
  }
}

module.exports = { commands, handler };
