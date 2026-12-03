// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["autotype"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    if (!XliconTheCreator) return XliconStickOwner();
      
          if (q === 'on') {
              db.settings[botNumber].autotype = true;
              return replygcxlicon(`Successfully changed Auto-Typing to ${q}`);
          } else if (q === 'off') {
              db.settings[botNumber].autotype = false;
              return replygcxlicon(`Successfully changed Auto-Typing to ${q}`);
          } else {
              return replygcxlicon(`
                  Please choose an option to enable or disable ${command}.
      
                  Usage:
                  - ${prefix + command} on  : Enable Auto-Typing
                  - ${prefix + command} off : Disable Auto-Typing
      
                  Example: ${prefix + command} on
              `);
          }
          
  }
}

module.exports = { commands, handler };
