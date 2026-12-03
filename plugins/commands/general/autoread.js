// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["autoread"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    if (!XliconTheCreator) return XliconStickOwner();
      
          if (q === 'on') {
              db.settings[botNumber].autoread = true;
              return replygcxlicon(`Successfully changed Auto-Read to ${q}`);
          } else if (q === 'off') {
              db.settings[botNumber].autoread = false;
              return replygcxlicon(`Successfully changed Auto-Read to ${q}`);
          } else {
              return replygcxlicon(`
                  Please choose an option to enable or disable ${command}.
      
                  Usage:
                  - ${prefix + command} on  : Enable Auto-Read
                  - ${prefix + command} off : Disable Auto-Read
      
                  Example: ${prefix + command} on
              `);
          }
          
  }
}

module.exports = { commands, handler };
