// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["onlygroup","onlygc"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    if (!XliconTheCreator) return XliconStickOwner();
          
          if (q == 'on') {
              db.settings[botNumber].onlygrub = true;
              return replygcxlicon(`Successfully changed Onlygroup to ${q}`);
          } else if (q == 'off') {
              db.settings[botNumber].onlygrub = false;
              return replygcxlicon(`Successfully changed Onlygroup to ${q}`);
          } else {
              return replygcxlicon(`
                  Please choose an option to enable or disable ${command}.
      
                  Usage:
                  - ${prefix + command} on  : Enable Onlygroup
                  - ${prefix + command} off : Disable Onlygroup
      
                  Example: ${prefix + command} on
              `);
          }
          
  }
}

module.exports = { commands, handler };
