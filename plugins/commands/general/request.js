// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["request","reportbug"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        if (!text) return replygcxlicon(`Example : ${prefix + command} hi dev play command is not working 🐞`);
    
        const textt = `*| REQUEST/BUG |* 📝`;
        const teks1 = `\n\n*User* : @${m.sender.split("@")[0]} 👤\n*Request/Bug* : ${text} 🛠️`;
        const teks2 = `\n\n*Hii ${m.pushName},* Your request has been forwarded to my Owners 👑.\n*Please wait...* ⏳`;
    
        // Send to all owners
        for (let i of owner) {
            XliconBotInc.sendMessage(i + "@s.whatsapp.net", {
                text: textt + teks1,
                mentions: [m.sender],
            }, {
                quoted: m,
            });
        }
    
        // Send response to the user
        XliconBotInc.sendMessage(m.chat, {
            text: textt + teks2 + teks1,
            mentions: [m.sender],
        }, {
            quoted: m,
        });
    }
    
  }
}

module.exports = { commands, handler };
