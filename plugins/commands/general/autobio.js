// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["autobio"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    if (!XliconTheCreator) return XliconStickOwner();
    
        if (q == 'on') {
            db.settings[botNumber].autobio = true;
            return replygcxlicon(`Successfully changed AutoBio to ${q}`);
        } else if (q == 'off') {
            db.settings[botNumber].autobio = false;
            return replygcxlicon(`Successfully changed AutoBio to ${q}`);
        } else {
            return replygcxlicon(`
                Please choose an option to enable or disable ${command}.
    
                Usage:
                - ${prefix + command} on  : Enable AutoBio
                - ${prefix + command} off : Disable AutoBio
    
                Example: ${prefix + command} on
            `);
        }
        
  }
}

module.exports = { commands, handler };
