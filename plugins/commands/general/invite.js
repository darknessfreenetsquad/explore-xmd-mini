// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["invite"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
          if (!m.isGroup) return XliconStickGroup();
          if (!m.isBotAdmin) return XliconStickBotAdmin();
        
          if (!text) return replygcxlicon(`❗ Please provide the number you want to invite to the group.\n\nExample: *${prefix + command} 916909137213*`);
          if (text.includes('+')) return replygcxlicon(`⚠️ Please enter the number without the '+' sign.`);
          if (isNaN(text)) return replygcxlicon(`🚫 Please enter only the digits, along with your country code, without spaces.`);
        
          let group = m.chat;
          let link = 'https://chat.whatsapp.com/' + await XliconBotInc.groupInviteCode(group);
        
          try {
              await XliconBotInc.sendMessage(text + '@s.whatsapp.net', {
                  text: `🌟 *GROUP INVITATION*\n\nYou have been invited to join the group. Click the link below to join:\n\n🔗 ${link}`,
                  mentions: [m.sender]
              });
              replygcxlicon(`✅ An invite link has been successfully sent to the user.`);
          } catch (error) {
              console.error(error);
              replygcxlicon(`⚠️ Failed to send the invite. Please check the number and try again.`);
          }
        }
        
  }
}

module.exports = { commands, handler };
