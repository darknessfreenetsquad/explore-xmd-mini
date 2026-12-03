// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["join"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
              if (!XliconTheCreator) return XliconStickOwner()
              if (!text) return replygcxlicon('Enter Group Link!')
              if (!isUrl(args[0]) && !args[0].includes('whatsapp.com')) return replygcxlicon('Link Invalid!')
              const result = args[0].split('https://chat.whatsapp.com/')[1]
              XliconStickWait()
              await XliconBotInc.groupAcceptInvite(result).catch((res) => {
                if (res.data == 400) return replygcxlicon('Group Not Found❗');
                if (res.data == 401) return replygcxlicon('Bot Kicked From The Group❗');
                if (res.data == 409) return replygcxlicon('Bots Have Joined the Group❗');
                if (res.data == 410) return replygcxlicon('Group URL Has Been Reset❗');
                if (res.data == 500) return replygcxlicon('Full Group❗');
              })
            }
            
  }
}

module.exports = { commands, handler };
