// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["ai","gpt","openai"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        if (!text) return replygcxlicon(`*• Example:* ${prefix + command} what is your name`);
    
        try {
            const apiUrls = [
                'https://aemt.uk.to/openai?text=',
                'https://meitang.xyz/openai?text=',
                'https://btch.us.kg/openai?text=',
                'https://api.tioo.eu.org/openai?text=',
                'https://api.tioprm.eu.org/openai?text='
            ];
            const randomApiUrl = apiUrls[Math.floor(Math.random() * apiUrls.length)];
            let response = await fetch(randomApiUrl + encodeURIComponent(text));
    
            if (!response.ok) return replygcxlicon('❌ *Failed to fetch the response.* Please try again. 🔄');
    
            let gpt = await response.json();
    
            if (!gpt.result) return replygcxlicon('❌ *No result found.* Please try again with a different prompt. 🔄');
    
            const reply = `🌟 *OpenAI Response* 🌟\n\n💬 *Response:* ${gpt.result}\n\n📝 *Your Request:* ${text}`;
    
            await XliconBotInc.sendMessage(m.chat, {
                image: { url: 'https://i.ibb.co/xz5JwB6/Xlicon-Pic.jpg' },
                caption: reply,
                mentions: [m.sender]
            });
    
        } catch (e) {
            console.error(e);
            return replygcxlicon(`❗ *Error:* ${e.message} ⚠️`);
        }
    }
    
  }
}

module.exports = { commands, handler };
