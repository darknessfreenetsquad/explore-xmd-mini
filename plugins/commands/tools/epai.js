// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["epai","eliteai"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon(`Usage: ${prefix + command} <prompt>`);
      try {
        const result = await eliteChat(text);
        return replygcxlicon(`${global.botname} ${global.botversion} AI\n\n${result.text || result.result || 'No response returned.'}\n\nProvider: EliteProTech`);
      } catch (error) {
        console.error('[EliteProTech AI] ', error.message);
        return replygcxlicon('AI service is temporarily unavailable. Please try again later.');
      }
    }
    
  }
}

module.exports = { commands, handler };
