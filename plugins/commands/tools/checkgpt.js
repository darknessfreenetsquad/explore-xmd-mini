// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["checkgpt"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        if (!text) return replygcxlicon(`*• Example:* ${prefix + command} input your text`);
    
        try {
            let apiUrl = `${global.api}ai/text-detector?apikey=${global.id}&prompt=${encodeURIComponent(text)}`;
            let response = await fetch(apiUrl);
    
            if (!response.ok) return replygcxlicon('❌ Failed to analyze the text. Please try again.');
    
            let data = await response.json();
    
            const feedback = `*🤖 GPT Text Analysis*\n\n`
                + `*📝 Input Text:* \n_${data.result.input_text}_\n\n`
                + `*🌐 Detected Language:* \n_${data.result.detected_language}_\n\n`
                + `*💡 AI Detection Feedback:* \n_${data.result.feedback}_\n\n`
                + `*📊 AI Likelihood:* \n_${data.result.isHuman}% likely human-generated_\n\n`
                + `*💬 Additional Feedback:* \n_${data.result.additional_feedback}_\n`;
    
            await XliconBotInc.sendMessage(m.chat, {
                image: { url: 'https://i.ibb.co/xz5JwB6/Xlicon-Pic.jpg' },
                caption: feedback,
                mentions: [m.sender]
            });
    
        } catch (e) {
            console.error(e);
            return replygcxlicon("❗ *Error analyzing the text. Please try again.*");
        }
    }
    
  }
}

module.exports = { commands, handler };
