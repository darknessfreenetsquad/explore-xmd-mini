// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["poll"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        if (!XliconTheCreator) return XliconStickOwner()
                  let [poll, opt] = text.split("|")
                  if (text.split("|") < 2)
                      return await replygcxlicon(
                          `Mention question and atleast 2 options\nExample: ${prefix}poll Who is best admin?|Xlicon,Cheems,Doge...`
                      )
                  try {
                  let options = []
                  for (let i of opt.split(',')) {
                      options.push(i)
                  }
                  await XliconBotInc.sendMessage(m.chat, {
                      poll: {
                          name: poll,
                          values: options
                      }
                  })
                  } catch {
                    replygcxlicon(
                          `Mention question and atleast 2 options\nExample: ${prefix}poll Who is best admin?|Xlicon,Cheems,Doge...`
                      )
                      }
              }
              
  }
}

module.exports = { commands, handler };
