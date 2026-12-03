// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["nsfwcheck","moderate","textcheck"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon(`Usage: ${prefix + command} <text>`);
      try {
        const result = await detectText(text);
        const data = result.data || {};
        const verdict = data.isClean ? 'CLEAN' : 'PROFANITY DETECTED';
        return replygcxlicon(`${global.botname} text check\n\nVerdict: ${verdict}\nProvider: ${data.provider || 'OmegaTech'}\nMatches: ${(data.matches || []).join(', ') || 'none'}`);
      } catch (error) {
        console.error('[OmegaTech NSFW] ', error.message);
        return replygcxlicon('Text moderation is temporarily unavailable.');
      }
    }
    
  }
}

module.exports = { commands, handler };
