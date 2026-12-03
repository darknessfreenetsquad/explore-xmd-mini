// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["self","public","mode"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
          if (!XliconTheCreator) return XliconStickOwner();
      
          // Check if the command is to toggle on or off directly
          if (q == 'on') {
              XliconBotInc.public = true;
              replygcxlicon('*Successfully changed to Public Usage*');
          } else if (q == 'off') {
              XliconBotInc.public = false;
              replygcxlicon('*Successfully changed to Self Usage*');
          } else {
              // Send a direct message indicating the change
              replygcxlicon('Please specify the mode you want to switch to:\n- `on` for Public Usage\n- `off` for Self Usage');
          }
      }
      
  }
}

module.exports = { commands, handler };
