// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["antibadword","antitoxic"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
       if (!m.isGroup) return XliconStickGroup();
        if (!m.isBotAdmin) return await replygcxlicon('I need to be an admin to use this command.');
        if (!m.isAdmin && !XliconTheCreator) return await replygcxlicon('You need to be an admin or the bot creator to use this command.');
    
        if (args[0] === 'on') {
            db.groups[m.chat].badword = true;
            await replygcxlicon(`${command} is enabled.`);
        } else if (args[0] === 'off') {
            db.groups[m.chat].badword = false;
            await replygcxlicon(`${command} is disabled.`);
        } else {
            await replygcxlicon(`Hi ${m.pushName},\nPlease use the command with 'on' or 'off'.\nExample: *${prefix + command} on* or *${prefix + command} off*`);
        }
    }
    
  }
}

module.exports = { commands, handler };
