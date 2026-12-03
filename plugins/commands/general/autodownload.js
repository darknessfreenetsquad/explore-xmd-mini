// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["autodownload","autodl"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            if (!XliconTheCreator) return XliconStickOwner();
        await XliconStickWait()
            if (q == 'on') {
                db.settings[botNumber].autodownload = true;
                return replygcxlicon(`Successfully changed Auto Download to ${q} ✅`);
            } else if (q == 'off') {
                db.settings[botNumber].autodownload = false;
                return replygcxlicon(`Successfully changed Auto Download to ${q} ❌`);
            } else {
               
                const replyMessage = `Hi ${m.pushName},\n\nPlease choose to *${command}*:\n\n`
                    + `✅ *Enable Auto Download*\n❌ *Disable Auto Download*`;
        
                return replygcxlicon(replyMessage);
            }
        }
        
  }
}

module.exports = { commands, handler };
