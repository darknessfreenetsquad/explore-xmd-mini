// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["autoswview","autostatusview"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    if (!XliconTheCreator) return XliconStickOwner();
          if (args[0] === 'on') {
              db.settings[botNumber].antiswview = true;
              replygcxlicon(`${command} is enabled`);
          } else if (args[0] === 'off') {
              db.settings[botNumber].antiswview = false;
              replygcxlicon(`${command} is disabled`);
          } else {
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

module.exports = { commands, handler };
