// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["ffstalk"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!q) return replygcxlicon(`*Example:* ${prefix + command} 946716486`);
    
      await XliconStickWait();
      let ffstalk = require('../lib/scraper');
      let eeh = await ffstalk.ffstalk(`${q}`);
      
      // Create a formatted message for Free Fire stalk
      let ffCaption = `🔥 *Free Fire Stalker* 🔥\n\n` +
                      `🆔 *ID:* ${eeh.id}\n` +
                      `👤 *Nickname:* ${eeh.nickname}`;
      
      replygcxlicon(ffCaption);
    }
    
  }
}

module.exports = { commands, handler };
