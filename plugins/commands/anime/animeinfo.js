// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["animeinfo"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon(`Which anime are you looking for?`);
    
      const fetchAnimeInfo = async (animeName) => {
        const api = `https://abra.abrahamdw882.workers.dev/search/${encodeURIComponent(animeName)}`;
    
        try {
          const response = await axios.get(api);
          if (response.status !== 200 || !response.data.results || response.data.results.length === 0) {
            console.error('No results found in API response');
            return null;
          }
          return response.data.results;
        } catch (error) {
          console.error('Error fetching anime info:', error);
          return null;
        }
      };
    
      await XliconStickWait();
      const animeName = text.trim();
      const results = await fetchAnimeInfo(animeName);
    
      if (!results) {
        return replygcxlicon('❌ Failed to fetch anime information. Please try again.');
      }
    
      let animetxt = `Anime Information for *"${animeName}"*:\n\n`;
      results.forEach(anime => {
        animetxt += `🎀 *Title:* ${anime.title}\n🎋 *Release Date:* ${anime.releaseDate}\n🆔 *ID:* ${anime.id}\n🌐 *Link:* ${anime.link}\n🖼️ *Image:* ${anime.img}\n\n`;
      });
    
      await XliconBotInc.sendMessage(m.chat, {
        text: `Hi ${m.pushName}\n_*Here is the result of ${animeName}*_\n\n${animetxt}`,
        image: { url: results[0].img },
        quoted: m
      });
    
    }
    
  }
}

module.exports = { commands, handler };
