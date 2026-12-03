// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["autoblock"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    if (!XliconTheCreator) return XliconStickOwner();
          
          if (q == 'on') {
              db.settings[botNumber].autoblocknum = true;
              return replygcxlicon(`Successfully changed Auto-Block to ${q}`);
          } else if (q == 'off') {
              db.settings[botNumber].autoblocknum = false;
              return replygcxlicon(`Successfully changed Auto-Block to ${q}`);
          } else {
              return replygcxlicon(`
                  Please choose an option to enable or disable ${command}.
      
                  Usage:
                  - ${prefix + command} on  : Enable Auto-Block
                  - ${prefix + command} off : Disable Auto-Block
      
                  Example: ${prefix + command} on
              `);
          }
          
  }
}

module.exports = { commands, handler };
