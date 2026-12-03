// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["spam"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    if (!XliconTheCreator) return XliconStickOwner()
                    if (!text) return replygcxlicon(`Use ${prefix + command} text|amount 📝`)
                    
                    xliconarg = text.split("|")
                    if (!xliconarg) return replygcxlicon(`Use ${prefix + command} text|amount 📝`)
                    
                    if (Number(xliconarg[1]) >= 50) return replygcxlicon('Max 50! 🚫')
                    
                    if (isNaN(xliconarg[1])) return replygcxlicon(`The amount must be a number 🔢`)
                
                    // Send the message multiple times
                    for (let i = 0; i < xliconarg[1]; i++) {
                        XliconBotInc.sendMessage(m.chat, {text: xliconarg[0]})
                    }
                
                    replygcxlicon(`Successfully sent ${xliconarg[1]} messages ✉️!`)
                    
  }
}

module.exports = { commands, handler };
