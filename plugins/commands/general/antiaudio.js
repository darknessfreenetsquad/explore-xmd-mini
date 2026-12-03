// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["antiaudio"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!m.isGroup) return XliconAudioGroup();
      if (!m.isBotAdmin) return XliconAudioBotAdmin();
      if (!m.isAdmin && !XliconTheCreator) return XliconAudioAdmin();
    
      if (args[0] === 'on') {
          db.groups[m.chat].antiaudio = true;
          replygcxlicon(`${command} is enabled`);
      } else if (args[0] === 'off') {
          db.groups[m.chat].antiaudio = false;
          replygcxlicon(`${command} is disabled`);
      } else {
          replygcxlicon(`Please use *${prefix + command} on* to enable and *${prefix + command} off* to disable.`);
      }
    }
    
  }
}

module.exports = { commands, handler };
