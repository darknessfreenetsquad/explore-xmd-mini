// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["autorecordtype"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    if (!XliconTheCreator) return XliconStickOwner();
          if (q === 'on') {
              db.settings[botNumber].autorecordtype = true;
              replygcxlicon(`Successfully changed Auto-RecordingTyping to ${q}`);
          } else if (q === 'off') {
              db.settings[botNumber].autorecordtype = false;
              replygcxlicon(`Successfully changed Auto-RecordingTyping to ${q}`);
          } else {
              return replygcxlicon(`
                  Please choose an option to enable or disable ${command}.
      
                  Usage:
                  - ${prefix + command} on  : Enable Auto-RecordingTyping
                  - ${prefix + command} off : Disable Auto-RecordingTyping
      
                  Example: ${prefix + command} on
              `);
          }
          
  }
}

module.exports = { commands, handler };
