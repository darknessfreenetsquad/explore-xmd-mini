// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["antilocation"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!m.isGroup) return XliconStickGroup();
      if (!m.isBotAdmin) return XliconStickBotAdmin();
      if (!m.isAdmin && !XliconTheCreator) return XliconStickAdmin();
    
      if (args[0] === 'on') {
        db.groups[m.chat].antilocation = true;
        return replygcxlicon(`${command} is enabled ✅`);
      } else if (args[0] === 'off') {
        db.groups[m.chat].antilocation = false;
        return replygcxlicon(`${command} is disabled ❌`);
      } else {
        return replygcxlicon(`Please specify 'on' or 'off' to ${command}.`);
      }
    }
      
  }
}

module.exports = { commands, handler };
