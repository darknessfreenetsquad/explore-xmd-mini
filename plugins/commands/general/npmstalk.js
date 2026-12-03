// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["npmstalk"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!q) return replygcxlicon(`*Example:* ${prefix + command} xliconapi`);
    
      await XliconStickWait();
      let npmstalk = require('../lib/scraper');
      let eha = await npmstalk.npmstalk(q);
      
      // Create a formatted message for npm stalk
      let npmCaption = `📦 *NPM Stalker* 📦\n\n` +
                       `🌟 *Name:* ${eha.name}\n` +
                       `🔄 *Version Latest:* ${eha.versionLatest}\n` +
                       `🛠️ *Version Publish:* ${eha.versionPublish}\n` +
                       `🔧 *Version Update:* ${eha.versionUpdate}\n` +
                       `📈 *Latest Dependencies:* ${eha.latestDependencies}\n` +
                       `📅 *Publish Dependencies:* ${eha.publishDependencies}\n` +
                       `🕒 *Publish Time:* ${eha.publishTime}\n` +
                       `📆 *Latest Publish Time:* ${eha.latestPublishTime}`;
      
      replygcxlicon(npmCaption);
    }
    
  }
}

module.exports = { commands, handler };
