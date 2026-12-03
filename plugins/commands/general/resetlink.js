// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["resetlink","revoke","newlink","newurl"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
          if (!m.isGroup) return XliconStickGroup()
          if (!m.isAdmin) return XliconStickAdmin()
          if (!m.isBotAdmin) return XliconStickBotAdmin()
          await XliconBotInc.groupRevokeInvite(m.chat).then((a) => {
            replygcxlicon(`Reset Success, Group Invite Link ${m.metadata.subject}`)
          }).catch((err) => replygcxlicon('Fail!'))
        }
        
  }
}

module.exports = { commands, handler };
