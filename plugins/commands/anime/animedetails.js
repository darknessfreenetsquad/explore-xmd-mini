// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["animedetails"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      const id = text.trim();
      if (!/^\d+$/.test(id)) return replygcxlicon(`Usage: ${prefix + command} <AniList ID>\nExample: ${prefix + command} 20`);
      try {
        const anime = await trashcore.request(`/anime/${id}`);
        const title = anime.title || anime.titles?.english || anime.titles?.romaji || 'Unknown';
        return replygcxlicon(`🎌 ${title}\nEpisodes: ${anime.episodes ?? 'Unknown'}\nStatus: ${anime.status || 'Unknown'}\nScore: ${anime.score ?? 'Unknown'}\nGenres: ${(anime.genres || []).join(', ') || 'Unknown'}\nStudio: ${anime.studio || 'Unknown'}\n${anime.description || anime.synopsis || 'No description available.'}\n\nProvider: TRASHCORE API`);
      } catch (error) {
        console.error('[TRASHCORE Anime Details] ', error.message);
        return replygcxlicon('Anime details are temporarily unavailable.');
      }
    }
    
  }
}

module.exports = { commands, handler };
