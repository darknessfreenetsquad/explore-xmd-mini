// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["searchsoundcloud"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon(`*• Example:* ${prefix + command} metamorphosis`);
    
      const fetchSoundCloudResults = async (query) => {
        const apiUrl = `https://bk9.fun/search/soundcloud?q=${encodeURIComponent(query)}`;
    
        try {
          const response = await fetch(apiUrl);
          if (!response.ok) {
            console.error(`API response not OK: ${response.status} ${response.statusText}`);
            throw new Error('API response not OK');
          }
          const json = await response.json();
          return json.status && json.BK9 && json.BK9.length > 0 ? json.BK9 : null;
        } catch (error) {
          console.error(`Error fetching from ${apiUrl}:`, error);
        }
        return null;
      };
    
      try {
        await XliconStickWait();
        const query = text.trim();
        const results = await fetchSoundCloudResults(query);
    
        if (!results) {
          return replygcxlicon('❌ Failed to fetch SoundCloud results. Please try again.');
        }
    
        let soundCloudText = `🎵 *SoundCloud Results for* _"${query}"_:\n\n`;
        results.forEach((track, index) => {
          soundCloudText += `🔊 *Title:* ${track.title}\n🔗 *Link:* ${track.link}\n\n`;
        });
    
        // Send the formatted text without generateWAMessageFromContent
        return replygcxlicon(soundCloudText);
    
      } catch (e) {
        return replygcxlicon("`*Error*`");
      }
    }
    
  }
}

module.exports = { commands, handler };
