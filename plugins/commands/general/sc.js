// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["sc","script","donate","cekupdate","updatebot","cekbot","sourcecode"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        let me = m.sender;
        let teks = `✨ *${global.botname} Script* ✨\n\n` +
                   `📺 *YouTube:* ${global.websitex}\n` +
                   `🐙 *GitHub:* ${global.botscript}\n\n` +
                   `👋 *Hi* @${me.split('@')[0]}! \n` +
                   `💖 _Don't forget to donate to support us!_ 🍜👇\n` +
                   `https://i.ibb.co/SBXWb1R/donate.jpg`;
    
        sendXliconBotIncMessage(m.chat, { 
            text: teks,
            mentions: [me],
            contextInfo: {
                forwardingScore: 9999999,
                isForwarded: true,
                mentionedJid: [me],
                "externalAdReply": {
                    "showAdAttribution": true,
                    "renderLargerThumbnail": true,
                    "title": global.botname, 
                    "containsAutoReply": true,
                    "mediaType": 1, 
                    "thumbnail": fs.readFileSync("./XliconMedia/theme/XliconPic.jpg"),
                    "mediaUrl": `${wagc}`,
                    "sourceUrl": `${wagc}`
                }
            }
        });
    }
    
  }
}

module.exports = { commands, handler };
