// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["demoteall"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
                            if (!m.isGroup) return XliconStickGroup()
                            if (!m.isAdmin && !XliconTheCreator) return XliconStickAdmin()
                            if (!m.isBotAdmin) return XliconStickBotAdmin()
                             const xlicondemoteall = (args[0] === 'numBut')
                             ? text.replace(`${args[0]} `, '').split('|')
                             : (Number(args[0]))
                               ? groupMetadata.participants
                                 .filter(item => item.id.startsWith(args[0].replace('+', '')) && item.id !== botNumber && item.id !== `${ownernumber}@s.whatsapp.net`)
                                 .map(item => item.id)
                               : groupMetadata.participants
                                 .filter(item => item.id !== botNumber && item.id !== `${ownernumber}@s.whatsapp.net`)
                                 .map(item => item.id);
                            for (let demote of xlicondemoteall) {
                            await XliconBotInc.groupParticipantsUpdate(m.chat, [(args[0] === "numBut") ? `${demote}@s.whatsapp.net` : demote], "demote");
                            await sleep(100);
                            }
                            replygcxlicon(`✅ Success`);
                           
                           }
                           
  }
}

module.exports = { commands, handler };
