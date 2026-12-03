// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["closetime"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    if (!m.isGroup) return XliconStickGroup(); // Ensure the command is used in a group
        if (!m.isAdmin && !XliconTheCreator) return XliconStickAdmin(); // Check if the user is an admin
        if (!m.isBotAdmin) return XliconStickBotAdmin(); // Check if the bot is an admin
    
        // Determine the time based on the user's input
        if (args[1] == 'second') {
            var timer = args[0] * 1000; // Convert to milliseconds
        } else if (args[1] == 'minute') {
            var timer = args[0] * 60000; // Convert to milliseconds
        } else if (args[1] == 'hour') {
            var timer = args[0] * 3600000; // Convert to milliseconds
        } else if (args[1] == 'day') {
            var timer = args[0] * 86400000; // Convert to milliseconds
        } else {
            return replygcxlicon('*Select:*\nsecond\nminute\nhour\n\n*Example:*\n10 second');
        }
    
        // Notify about the close time
        replygcxlicon(`⏳ *Close time* ${args[0]} ${args[1]} starting from now...`);
    
        setTimeout(() => {
            var nomor = m.participant;
            const close = `🔒 *Close time*: The group is now closed by admin. Only admins can send messages.`;
            XliconBotInc.groupSettingUpdate(m.chat, 'announcement'); // Set group to closed mode
            replygcxlicon(close); // Notify the group that the group is now closed
        }, timer);
        
  }
}

module.exports = { commands, handler };
