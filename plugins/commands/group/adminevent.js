// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["adminevent"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!m.isGroup) return XliconStickGroup();
      if (!isAdmins && !XliconTheCreator) return XliconStickAdmin();
      if (args.length < 1) return replygcxlicon('on/off?');
      if (args[0] === 'on') {
          adminevent = true;
          replygcxlicon(`${command} is enabled`);
      } else if (args[0] === 'off') {
          adminevent = false;
          replygcxlicon(`${command} is disabled`);
      }
    }
    
  }
}

module.exports = { commands, handler };
