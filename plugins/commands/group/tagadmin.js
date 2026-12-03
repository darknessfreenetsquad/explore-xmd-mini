// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["tagadmin","listadmin","admin"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
          if (!m.isGroup) return XliconStickGroup();
        
          const groupAdmins = participants.filter(p => p.admin);
          const listAdmin = groupAdmins.map((v, i) => `${i + 1}. @${v.id.split('@')[0]}`).join('\n');
          const owner = groupMetadata.owner || groupAdmins.find(p => p.admin === 'superadmin')?.id || m.chat.split`-`[0] + '@s.whatsapp.net';
        
          let text = `👑 *Group Admins:*\n${listAdmin}\n\n📜 *Group Owner*: @${owner.split('@')[0]}`;
        
          // Send message with admin list
          await replygcxlicon(text);
        }
        
  }
}

module.exports = { commands, handler };
