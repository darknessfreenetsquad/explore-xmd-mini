// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["mangainfo"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      const mangaTitle = text.trim();
      if (!mangaTitle) {
        return replygcxlicon('❌ Provide a manga title, e.g., mangainfo One Piece');
      }
    
      try {
        const mangaSearchUrl = `https://api.mangadex.org/manga?title=${encodeURIComponent(mangaTitle)}&limit=1&availableTranslatedLanguage[]=en`;
        const searchResponse = await axios.get(mangaSearchUrl);
    
        if (!searchResponse.data || !searchResponse.data.data || searchResponse.data.data.length === 0) {
          return replygcxlicon(`❌ No English manga found with the title "${mangaTitle}".`);
        }
    
        const manga = searchResponse.data.data[0];
        const { title, description, status, tags } = manga.attributes;
    
        const genres = tags
          .map((tag) => tag.attributes.name.en)
          .join(', ') || 'Unknown';
    
        const replyText = `
    *📖 Manga Info:*
    📚 *Title:* ${title.en || 'No title available'}
    📜 *Description:* ${description.en || 'No description available'}
    🔖 *Status:* ${status || 'Unknown'}
    🎭 *Genres:* ${genres}
    `;
    
        return replygcxlicon(replyText);
      } catch (error) {
        console.error('Error fetching manga info:', error.message);
        return replygcxlicon(`❌ Error fetching manga info: ${error.message}`);
      }
    }
    
  }
}

module.exports = { commands, handler };
