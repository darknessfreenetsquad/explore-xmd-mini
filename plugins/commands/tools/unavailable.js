// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["unavailable"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
          if (!XliconTheCreator) return XliconStickOwner();
      
          if (q === 'on') {
              db.settings[botNumber].online = true;
              replygcxlicon(`Successfully changed unavailable to ${q}`);
          } else if (q === 'off') {
              db.settings[botNumber].online = false;
              replygcxlicon(`Successfully changed unavailable to ${q}`);
          } else {
              replygcxlicon(`Please use *${prefix + command} on* to enable and *${prefix + command} off* to disable.`);
          }
      }
      
  }
}

module.exports = { commands, handler };
