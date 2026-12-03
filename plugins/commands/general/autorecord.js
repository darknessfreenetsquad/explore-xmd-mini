// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["autorecord"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    if (!XliconTheCreator) return XliconStickOwner();
          if (q === 'on') {
              db.settings[botNumber].autorecord = true;
              replygcxlicon(`Successfully changed Auto-Recording to ${q}`);
          } else if (q === 'off') {
              db.settings[botNumber].autorecord = false;
              replygcxlicon(`Successfully changed Auto-Recording to ${q}`);
          } else {
              return replygcxlicon(`
                  Please choose an option to enable or disable ${command}.
      
                  Usage:
                  - ${prefix + command} on  : Enable Auto-Recording
                  - ${prefix + command} off : Disable Auto-Recording
      
                  Example: ${prefix + command} on
              `);
          }
          
  }
}

module.exports = { commands, handler };
