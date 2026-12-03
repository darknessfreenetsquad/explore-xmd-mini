// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["epytsearch","ytfind"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon(`Usage: ${prefix + command} <YouTube search>`);
      try {
        try {
          const result = await trashcore.youtubeSearch(text, 5);
          const videos = result.results || [];
          if (videos.length) {
            const lines = videos.slice(0, 5).map((video, index) => `${index + 1}. ${video.title || 'Untitled'}\n${video.url || ''}\nChannel: ${video.channel || 'Unknown'}\nDuration: ${video.duration || 'Unknown'}`).join('\n\n');
            return replygcxlicon(`YouTube results for: ${text}\n\n${lines}\n\nProvider: TRASHCORE API`);
          }
        } catch (trashError) {
          console.error('[TRASHCORE YouTube] ', trashError.message);
        }
        const result = await eliteYoutubeSearch(text);
        const videos = result.results?.videos || [];
        if (!videos.length) return replygcxlicon('No YouTube videos found for that search.');
        const lines = videos.slice(0, 5).map((video, index) => `${index + 1}. ${video.title || 'Untitled'}\n${video.url || ''}`).join('\n\n');
        return replygcxlicon(`YouTube results for: ${text}\n\n${lines}\n\nProvider: EliteProTech`);
      } catch (error) {
        console.error('[EliteProTech YouTube] ', error.message);
        return replygcxlicon('YouTube search is temporarily unavailable. Please try again later.');
      }
    }
    
  }
}

module.exports = { commands, handler };
