// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["searchchapter"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      const mangaTitle = text.trim();
      if (!mangaTitle) {
        return replygcxlicon('❌ Provide a manga title, e.g., searchchapter One Piece');
      }
    
      try {
        const mangaSearchUrl = `https://api.mangadex.org/manga?title=${encodeURIComponent(mangaTitle)}&limit=1&availableTranslatedLanguage[]=en`;
        const searchResponse = await axios.get(mangaSearchUrl);
    
        if (!searchResponse.data || !searchResponse.data.data || searchResponse.data.data.length === 0) {
          return replygcxlicon(`❌ No English manga found with the title "${mangaTitle}".`);
        }
    
        const mangaId = searchResponse.data.data[0].id;
        const chaptersUrl = `https://api.mangadex.org/chapter?manga=${mangaId}&translatedLanguage[]=en&limit=10`;
        const chaptersResponse = await axios.get(chaptersUrl);
    
        if (!chaptersResponse.data || chaptersResponse.data.data.length === 0) {
          return replygcxlicon(`❌ No chapters found for "${mangaTitle}".`);
        }
    
        const chaptersList = chaptersResponse.data.data
          .map(
            (chapter) =>
              `📘 Chapter ${chapter.attributes.chapter}: ${chapter.attributes.title || "Untitled"}`
          )
          .join('\n');
    
        const replyText = `*📚 Available Chapters for "${mangaTitle}":*\n${chaptersList}`;
        return replygcxlicon(replyText);
      } catch (error) {
        console.error('Error fetching chapters:', error.message);
        return replygcxlicon(`❌ Error fetching chapters: ${error.message}`);
      }
    }
    
  }
}

module.exports = { commands, handler };
