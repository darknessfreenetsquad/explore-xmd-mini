// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["pushcontact"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
          if (!XliconTheCreator) return XliconStickOwner()
          if (!m.isGroup) return XliconStickGroup()
          if (!text) return replygcxlicon(`text?`)
          let mem = await participants.filter(v => v.id.endsWith('.net')).map(v => v.id)
          replygcxlicon(`Success in pushing the message to contacts`)
          for (let pler of mem) {
          XliconBotInc.sendMessage(pler, { text: q})
           }  
           replygcxlicon(`✔️ Done!`);
      
            }
            
  }
}

module.exports = { commands, handler };
