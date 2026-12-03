// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["editinfo"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
                              if (!m.isGroup) return XliconStickGroup(); // Ensure the command is used in a group
                              if (!m.isBotAdmin) return await replygcxlicon('❌ I need to be an admin to use this command.');
                              if (!m.isAdmin && !XliconTheCreator) return await replygcxlicon('❌ You need to be an admin or the bot creator to use this command.');
                          
                              if (args[0] === 'open') {
                                  await XliconBotInc.groupSettingUpdate(m.chat, 'unlocked');
                                  await replygcxlicon('🔓 Successfully opened the group info edit settings. Now, all members can edit group info.');
                              } else if (args[0] === 'close') {
                                  await XliconBotInc.groupSettingUpdate(m.chat, 'locked');
                                  await replygcxlicon('🔒 Successfully closed the group info edit settings. Only admins can edit group info now.');
                              } else {
                                  await replygcxlicon(`👋 Hi ${m.pushName},\nPlease use the command with 'open' or 'close'.\nExample: *${prefix + command} open* or *${prefix + command} close*`);
                              }
                          }
                          
  }
}

module.exports = { commands, handler };
