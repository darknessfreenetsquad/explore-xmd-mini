// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["ephemeral"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
          if (!m.isGroup) return XliconStickGroup();
          if (!m.isBotAdmin) return await replygcxlicon('I need to be an admin to use this command.');
          if (!m.isAdmin) return await replygcxlicon('You need to be an admin to use this command.');
      
          if (args[0] === 'on') {
              await XliconBotInc.sendMessage(m.chat, { disappearingMessagesInChat: WA_DEFAULT_EPHEMERAL });
              await replygcxlicon('Ephemeral messages are now enabled.');
          } else if (args[0] === 'off') {
              await XliconBotInc.sendMessage(m.chat, { disappearingMessagesInChat: false });
              await replygcxlicon('Ephemeral messages are now disabled.');
          } else {
              await replygcxlicon(`Hi ${m.pushName},\nPlease use the command with 'on' or 'off'.\nExample: *${prefix + command} on* or *${prefix + command} off*`);
          }
      }
      
  }
}

module.exports = { commands, handler };
