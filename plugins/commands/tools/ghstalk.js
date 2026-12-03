// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["ghstalk","githubstalk"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!q) return replygcxlicon(`*Example:* ${prefix + command} DGXlicon`);
    
      await XliconStickWait();
      let githubstalk = require('../lib/scraper');
      let aj = await githubstalk.githubstalk(`${q}`);
    
      // Create a formatted message with emojis and styling
      let caption = `🌐 *Github Stalker* 🌐\n\n` +
                    `👤 *Username:* ${aj.username}\n` +
                    `🆔 *Nickname:* ${aj.nickname}\n` +
                    `📝 *Bio:* ${aj.bio}\n` +
                    `🔍 *Id:* ${aj.id}\n` +
                    `🔗 *NodeId:* ${aj.nodeId}\n` +
                    `📸 *Profile Picture:* ${aj.profile_pic}\n` +
                    `🌍 *Url Github:* ${aj.url}\n` +
                    `🏷️ *Type:* ${aj.type}\n` +
                    `👥 *Admin:* ${aj.admin}\n` +
                    `🏢 *Company:* ${aj.company}\n` +
                    `📝 *Blog:* ${aj.blog}\n` +
                    `📍 *Location:* ${aj.location}\n` +
                    `✉️ *Email:* ${aj.email}\n` +
                    `📦 *Public Repos:* ${aj.public_repo}\n` +
                    `📜 *Public Gists:* ${aj.public_gists}\n` +
                    `👥 *Followers:* ${aj.followers}\n` +
                    `👣 *Following:* ${aj.following}\n` +
                    `📅 *Created At:* ${aj.created_at}\n` +
                    `🔄 *Updated At:* ${aj.updated_at}`;
    
      // Send the message with the user's profile picture
      XliconBotInc.sendMessage(m.chat, { 
          image: { url: aj.profile_pic }, 
          caption: caption 
      }, { quoted: m });
    }
    
  }
}

module.exports = { commands, handler };
