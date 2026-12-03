// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["onlyindo","onlyindonumber"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    if (!XliconTheCreator) return XliconStickOwner();
          if (q == 'on') {
              db.settings[botNumber].onlyindo = true;
              replygcxlicon(`Successfully Changed Only-Indonesian To ${q}`);
          } else if (q == 'off') {
              db.settings[botNumber].onlyindo = false;
              replygcxlicon(`Successfully Changed Only-Indonesian To ${q}`);
          } else {
              return replygcxlicon(`
                  Please choose an option to enable or disable ${command}.
      
                  Usage:
                  - ${prefix + command} on  : Enable Only-Indonesian
                  - ${prefix + command} off : Disable Only-Indonesian
      
                  Example: ${prefix + command} on
              `);
          }
          
  }
}

module.exports = { commands, handler };
