// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["opentime"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    if (!m.isGroup) return XliconStickGroup(); // Ensure the command is used in a group
                  if (!m.isAdmin && !XliconTheCreator) return replygcxlicon(mess.admin); // Check if the user is an admin
                  if (!m.isBotAdmin) return XliconStickBotAdmin(); // Check if the bot is an admin
              
                  // Determine the time based on the user's input
                  if (args[1] == 'second') {
                      var timer = args[0] * `1000`; // Convert to milliseconds
                  } else if (args[1] == 'minute') {
                      var timer = args[0] * `60000`; // Convert to milliseconds
                  } else if (args[1] == 'hour') {
                      var timer = args[0] * `3600000`; // Convert to milliseconds
                  } else if (args[1] == 'day') {
                      var timer = args[0] * `86400000`; // Convert to milliseconds
                  } else {
                      return replygcxlicon('*Select:*\nsecond\nminute\nhour\n\n*Example:*\n10 second');
                  }
              
                  // Notify about the open time
                  replygcxlicon(`⏰ *Open time* ${q} starting from now...`);
              
                  setTimeout(() => {
                      var nomor = m.participant;
                      const open = `🔓 *Open time*: The group is now opened by admin. Members can send messages.`;
                      XliconBotInc.groupSettingUpdate(m.chat, 'not_announcement'); // Set group to normal mode
                      replygcxlicon(open); // Notify the group that the group is open again
                  }, timer);
                  
  }
}

module.exports = { commands, handler };
