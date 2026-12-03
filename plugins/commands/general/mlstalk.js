// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["mlstalk"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!q) return replygcxlicon(`*Example:* ${prefix + command} 530793138|8129`);
    
      await XliconStickWait();
      let mlstalk = require('../lib/scraper');
      let dat = await mlstalk.mlstalk(q.split("|")[0], q.split("|")[1]);
      
      // Create a formatted message for Mobile Legend stalk
      let mlCaption = `📱 *Mobile Legend Stalker* 📱\n\n` +
                      `👤 *Username:* ${dat.userName}\n` +
                      `🆔 *ID:* ${q.split("|")[0]}\n` +
                      `🌍 *ID Zone:* ${q.split("|")[1]}`;
      
      replygcxlicon(mlCaption);
    }
    
  }
}

module.exports = { commands, handler };
