// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["animeairing"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      try {
        const result = await trashcore.animeAiring(text.trim() || undefined);
        const lines = (result.schedule || []).slice(0, 10).map((item, index) => `${index + 1}. ${item.title || 'Unknown'}\nEpisode: ${item.episode ?? 'Unknown'} | Airs: ${item.airs_at || 'Unknown'}`).join('\n\n');
        return replygcxlicon(`📅 Anime airing${text.trim() ? ` for ${text.trim()}` : ''}\n\n${lines || 'No airing schedule returned.'}\n\nProvider: TRASHCORE API`);
      } catch (error) {
        console.error('[TRASHCORE Anime Airing] ', error.message);
        return replygcxlicon('Anime airing data is temporarily unavailable.');
      }
    }
    
  }
}

module.exports = { commands, handler };
