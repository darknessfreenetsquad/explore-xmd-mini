// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["animetrending"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      try {
        const result = await trashcore.animeTrending(5);
        const lines = (result.results || []).slice(0, 5).map((anime, index) => `${index + 1}. ${anime.title || 'Unknown'}\nEpisodes: ${anime.episodes ?? 'Unknown'} | Score: ${anime.score ?? 'Unknown'}\nStatus: ${anime.status || 'Unknown'}\n${anime.url || ''}`).join('\n\n');
        return replygcxlicon(`🔥 Trending anime\n\n${lines || 'No anime returned.'}\n\nProvider: TRASHCORE API`);
      } catch (error) {
        console.error('[TRASHCORE Anime Trending] ', error.message);
        return replygcxlicon('Trending anime is temporarily unavailable.');
      }
    }
    
  }
}

module.exports = { commands, handler };
