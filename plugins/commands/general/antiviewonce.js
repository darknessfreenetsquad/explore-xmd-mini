// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["antiviewonce"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        if (!m.isGroup) return XliconStickGroup();
        if (!m.isBotAdmin) return XliconStickBotAdmin();
        if (!m.isAdmin && !XliconTheCreator) return XliconStickAdmin();
    
        if (args[0] === 'on') {
            db.groups[m.chat].antiviewonce = true;
            replygcxlicon(`${command} is enabled`);
        } else if (args[0] === 'off') {
            db.groups[m.chat].antiviewonce = false;
            replygcxlicon(`${command} is disabled`);
        } else {
            replygcxlicon(`Please use *${prefix + command} on* to enable and *${prefix + command} off* to disable.`);
        }
    }
    
  }
}

module.exports = { commands, handler };
