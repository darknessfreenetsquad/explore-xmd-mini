// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["banchat"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
                  if (!XliconTheCreator) {
                      if (m.isGroup) {
                          const groupId = m.chat;
                          
                          try {
                              // Load the list of banned groups from the JSON file
                              let bannedGroups = require('../database/jid.json');
                              
                              // Check if the group is already banned
                              if (!bannedGroups.includes(groupId)) {
                                  // Add the group ID to the list of banned groups
                                  bannedGroups.push(groupId);
                                  
                                  // Save the updated list to the JSON file
                                  const fs = require('fs');
                                  fs.writeFileSync('./database/jid.json', JSON.stringify(bannedGroups, null, 2));
                                  
                                  // Notify the group that it has been banned
                                  replygcxlicon(`🚫 This chat has been banned from using the bot.`);
                                  
                                  // Leave the group
                                  await XliconBotInc.groupLeave(groupId);
                                  replygcxlicon(`👋 The bot has left the group.`);
                              } else {
                                  replygcxlicon(`⚠️ This chat is already banned.`);
                              }
                          } catch (error) {
                              console.error(error);
                              replygcxlicon(`❌ An error occurred while banning this chat.`);
                          }
                      } else {
                          replygcxlicon(`⚠️ This command can only be used in a group chat.`);
                      }
                  } else {
                      replygcxlicon(`❌ Only the bot owner can use this command.`);
                  }
              }
              
  }
}

module.exports = { commands, handler };
