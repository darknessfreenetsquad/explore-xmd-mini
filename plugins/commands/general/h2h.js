// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["h2h"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text.trim()) return replygcxlicon(`Usage: ${prefix + command} <team vs team>`);
      try {
        const result = await trashcore.gameEvents(text.trim());
        const lines = (result.meetings || []).slice(0, 10).map((match) => `${match.date || 'Unknown date'}\n${match.score || 'No score'}\nVenue: ${match.venue || 'Unknown'}`).join('\n\n');
        return replygcxlicon(`⚽ Head-to-head: ${text.trim()}\n\n${lines || 'No meetings returned.'}\n\nProvider: TRASHCORE API`);
      } catch (error) {
        console.error('[TRASHCORE H2H] ', error.message);
        return replygcxlicon('Head-to-head data is temporarily unavailable.');
      }
    }
    
  }
}

module.exports = { commands, handler };
