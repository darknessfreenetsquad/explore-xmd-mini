// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["searchanime"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon(`Which anime are you looking for?`);
    
      const malScraper = require('mal-scraper');
      await XliconStickWait();
    
      try {
          try {
            const result = await trashcore.searchAnime(text, 5, 1);
            const anime = result.results?.[0];
            if (anime) {
              const animetxt = `
    🎀 *Title:* ${anime.title || 'Unknown'}
    💠 *Episodes:* ${anime.episodes ?? 'Unknown'}
    📈 *Status:* ${anime.status || 'Unknown'}
    💮 *Genres:* ${(anime.genres || []).join(', ') || 'Unknown'}
    🌟 *Score:* ${anime.score ?? 'Unknown'}
    🏢 *Studio:* ${anime.studio || 'Unknown'}
    🌐 *URL:* ${anime.url || 'Unavailable'}`;
              if (anime.cover) {
                await XliconBotInc.sendMessage(m.chat, { image: { url: anime.cover }, caption: `_*TRASHCORE Anime Search: ${text}*_\n\n${animetxt}` }, { quoted: m });
              } else {
                await replygcxlicon(`_*TRASHCORE Anime Search: ${text}*_\n\n${animetxt}`);
              }
              return;
            }
          } catch (trashError) {
            console.error('[TRASHCORE Anime] ', trashError.message);
          }
          // Fetch anime info
          const anime = await malScraper.getInfoFromName(text).catch(() => null);
          if (!anime) return replygcxlicon(`Could not find any anime with the name "${text}"`);
    
          // Prepare anime info message
          let animetxt = `
    🎀 *Title:* ${anime.title}
    🎋 *Type:* ${anime.type}
    🎐 *Premiered on:* ${anime.premiered}
    💠 *Total Episodes:* ${anime.episodes}
    📈 *Status:* ${anime.status}
    💮 *Genres:* ${anime.genres}
    🌟 *Score:* ${anime.score}
    💎 *Rating:* ${anime.rating}
    🏅 *Rank:* ${anime.ranked}
    🌐 *URL:* ${anime.url}
    ❄ *Description:* ${anime.synopsis}`;
    
          // Send the message with anime image and info
          await XliconBotInc.sendMessage(m.chat, {
              image: { url: anime.picture },
              caption: `Hi ${m.pushName}\n_*Here is the result of ${text}*_\n\n${animetxt}`
          }, { quoted: m });
    
      } catch (e) {
          console.error(e);
          return replygcxlicon("❗ Error fetching the anime. Please try again.");
      }
    }
    
  }
}

module.exports = { commands, handler };
