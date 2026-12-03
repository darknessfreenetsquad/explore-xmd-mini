// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["translate"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        if (!q) return replygcxlicon(`*❓ Where is the text?*\n\n📌 *Example usage:*\n*${prefix + command} <language id> <text>*\n*${prefix + command} ja yo wassup*`);
            await XliconStickWait()    
    
        const defaultLang = 'en';
        let lang = args[0];
        let text = args.slice(1).join(' ');
    
        if ((args[0] || '').length !== 2) {
            lang = defaultLang;
            text = args.join(' ');
        }
    
        if (!text && m.quoted && m.quoted.text) text = m.quoted.text;
    
        try {
            let result = await translate(text, { to: lang, autoCorrect: true }).catch(_ => null);
            if (!result || !result.text) return replygcxlicon('⚠️ Translation failed. Please try again.');
    
            const caption = `🌐 *Translated Text:* ${result.text}\n\n*🔤 From:* ${text}\n*🔠 To:* ${lang}`;
            const imageUrl = 'https://i.ibb.co/xz5JwB6/Xlicon-Pic.jpg';
    
            // Send the message with the image URL directly
            await XliconBotInc.sendMessage(m.chat, {
                image: { url: imageUrl },
                caption: caption,
                mentions: [m.sender]
            }, { quoted: m });
    
        } catch (e) {
            console.error('Error in translation:', e);
            replygcxlicon('⚠️ An error occurred. Please try again later.');
        }
    }
    
  }
}

module.exports = { commands, handler };
