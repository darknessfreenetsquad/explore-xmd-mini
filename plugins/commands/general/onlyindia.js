// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["onlyindia","onlyindianumber"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    if (!XliconTheCreator) return XliconStickOwner();
          if (q == 'on') {
              db.settings[botNumber].onlyindia = true;
              replygcxlicon(`Successfully Changed Only-Indian To ${q}`);
          } else if (q == 'off') {
              db.settings[botNumber].onlyindia = false;
              replygcxlicon(`Successfully Changed Only-Indian To ${q}`);
          } else {
              return replygcxlicon(`
                  Please choose an option to enable or disable ${command}.
      
                  Usage:
                  - ${prefix + command} on  : Enable Only-Indian
                  - ${prefix + command} off : Disable Only-Indian
      
                  Example: ${prefix + command} on
              `);
          }
          
  }
}

module.exports = { commands, handler };
