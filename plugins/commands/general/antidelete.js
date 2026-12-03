// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["antidelete"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
          if (!m.isGroup) return XliconStickGroup();
          if (!m.isAdmin) return XliconStickAdmin();
          if (!m.isBotAdmin) return XliconStickBotAdmin();
          if (text === 'on') {
              if (db.groups[m.chat].antidelete) return replygcxlicon('*Anti Delete is already active!*');
              db.groups[m.chat].antidelete = true;
              replygcxlicon('*Anti Delete Activated!*');
          } else if (text === 'off') {
              db.groups[m.chat].antidelete = false;
              replygcxlicon('*Anti Delete Disabled!*');
          } else {
              return replygcxlicon(`
                  Please choose an option to enable or disable Anti-Delete.
      
                  Usage:
                  - ${prefix + command} on  : Enable Anti-Delete
                  - ${prefix + command} off : Disable Anti-Delete
      
                  Example: ${prefix + command} on
              `);
          }
      }
      
  }
}

module.exports = { commands, handler };
