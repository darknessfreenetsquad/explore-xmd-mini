// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["onlyprivatechat","onlypc"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    if (!XliconTheCreator) return XliconStickOwner();
          if (q == 'on') {
              db.settings[botNumber].onlypc = true;
              replygcxlicon(`Successfully Changed Only-Pc To ${q}`);
          } else if (q == 'off') {
              db.settings[botNumber].onlypc = false;
              replygcxlicon(`Successfully Changed Only-Pc To ${q}`);
          } else {
              return replygcxlicon(`
                  Please choose an option to enable or disable ${command}.
      
                  Usage:
                  - ${prefix + command} on  : Enable Only-Pc
                  - ${prefix + command} off : Disable Only-Pc
      
                  Example: ${prefix + command} on
              `);
          }
          
  }
}

module.exports = { commands, handler };
