// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["anticall"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    if (!XliconTheCreator) return XliconStickOwner();
        if (args[0] === 'on') {
            db.settings[botNumber].anticall = true;
            replygcxlicon(`${command} is enabled`);
        } else if (args[0] === 'off') {
            db.settings[botNumber].anticall = false;
            replygcxlicon(`${command} is disabled`);
        } else {
            return replygcxlicon(`
                Please choose an option to enable or disable ${command}.
    
                Usage:
                - ${prefix + command} on  : Enable Anti-Call
                - ${prefix + command} off : Disable Anti-Call
    
                Example: ${prefix + command} on
            `);
        }
        
  }
}

module.exports = { commands, handler };
