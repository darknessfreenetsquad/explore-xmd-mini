// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["randommanga"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      try {
        const offset = Math.floor(Math.random() * 1000);
        const randomUrl = `https://api.mangadex.org/manga?limit=1&offset=${offset}&availableTranslatedLanguage[]=en`;
        const response = await axios.get(randomUrl);
    
        if (!response.data || !response.data.data || response.data.data.length === 0) {
          return replygcxlicon('❌ Could not fetch a random manga. Please try again.');
        }
    
        const manga = response.data.data[0];
        const { title, description, status, tags } = manga.attributes;
    
        const genres = tags.map(tag => tag.attributes.name.en).join(", ") || "N/A";
        const mangaDetails = `
    *📖 Random Manga Suggestion:*
    ⭐ *Title:* ${title.en || "N/A"}
    📝 *Description:* ${description?.en || "No description available"}
    📚 *Status:* ${status || "Unknown"}
    🎭 *Genres:* ${genres}
        `;
    
        return replygcxlicon(mangaDetails);
      } catch (error) {
        console.error('Error fetching random manga:', error.message);
        return replygcxlicon(`❌ Error fetching random manga: ${error.message}`);
      }
    }
    
  }
}

module.exports = { commands, handler };
