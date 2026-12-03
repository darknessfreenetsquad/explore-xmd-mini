// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["sendanimeid"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon(`Please provide the anime name to fetch IDs.`);
    
      const fetchAnimeIds = async (animeName) => {
        const api = `https://abra.abrahamdw882.workers.dev/search/${encodeURIComponent(animeName)}`;
    
        try {
          const response = await fetch(api);
          if (!response.ok) {
            console.error(`API response not OK: ${response.status} ${response.statusText}`);
            throw new Error('API response not OK');
          }
          const json = await response.json();
          if (json.results && json.results.length > 0) {
            return json.results.map(anime => ({ id: anime.id, title: anime.title })); // Return list of anime IDs and titles
          } else {
            console.error('No results found in API response');
          }
        } catch (error) {
          console.error(`Error fetching from ${api}:`, error);
        }
        return null; // Return null if no results found
      };
    
      await XliconStickWait();
      const animeName = text.trim();
      const animeData = await fetchAnimeIds(animeName);
    
      if (!animeData) {
        return replygcxlicon('❌ Failed to fetch anime IDs. Please try again.');
      }
    
      if (animeData.length === 0) {
        return replygcxlicon(`No anime IDs found for "${animeName}".`);
      }
    
      // Generate detailed text with title first, then ID
      let idText = `🎌 *Anime IDs for "${animeName}"* 🎌\n\n`;
      animeData.forEach((anime, index) => {
        idText += `🎥 *Title:* ${anime.title}\n🆔 *ID:* ${anime.id}\n\n`;
      });
    
      // Send the detailed ID and title list
      await XliconBotInc.sendMessage(m.chat, { text: idText });
    }
    
  }
}

module.exports = { commands, handler };
