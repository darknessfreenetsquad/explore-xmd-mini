// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["antiforeign"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!m.isGroup) return XliconStickGroup();
      if (!m.isBotAdmin) return XliconStickBotAdmin();
      if (!m.isAdmin && !XliconTheCreator) return XliconStickAdmin();
    
      // Check the command argument for enabling or disabling the feature
      if (args[0] === 'on') {
          db.groups[m.chat].antiforeignnum = true;
          return replygcxlicon(`${command} is enabled.`);
      } else if (args[0] === 'off') {
          db.groups[m.chat].antiforeignnum = false;
          return replygcxlicon(`${command} is disabled.`);
      } else {
          // Show message with options when invalid argument is provided
          return replygcxlicon(`
              Please choose an option to enable or disable ${command}.
    
              Usage:
              - ${prefix + command} on  : Enable ${command}
              - ${prefix + command} off : Disable ${command}
    
              Example: ${prefix + command} on
          `);
      }
    }
      
  }
}

module.exports = { commands, handler };
