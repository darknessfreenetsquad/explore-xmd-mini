// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["autosticker","autostickergc"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        if (!XliconTheCreator) return XliconStickOwner();
      
        if (q === 'on') {
          db.settings[botNumber].autosticker = true;
          return replygcxlicon(`Auto Sticker has been successfully enabled ✅`);
        } else if (q === 'off') {
          db.settings[botNumber].autosticker = false;
          return replygcxlicon(`Auto Sticker has been successfully disabled ❌`);
        } else {
          return replygcxlicon(`Please specify 'on' or 'off' to change the Auto Sticker setting.`);
        }
      }
        
  }
}

module.exports = { commands, handler };
