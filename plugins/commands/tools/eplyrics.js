// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["eplyrics","lyricsapi"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon(`Usage: ${prefix + command} <song title or artist>`);
      try {
        try {
          const result = await trashcore.lyrics(text);
          if (result?.lyrics) {
            return replygcxlicon(`🎵 ${result.title || text}\nArtist: ${result.artist || 'Unknown'}\n\n${result.lyrics}\n\nProvider: TRASHCORE API`);
          }
        } catch (trashError) {
          console.error('[TRASHCORE Lyrics] ', trashError.message);
        }
        const result = await eliteLyrics(text);
        const song = result.result?.[0];
        if (!song) return replygcxlicon(`No lyrics result found for "${text}".`);
        const lyricsText = song.plainLyrics || song.syncedLyrics || 'Lyrics are not available for this result.';
        return replygcxlicon(`🎵 ${song.trackName || text}\nArtist: ${song.artistName || 'Unknown'}\nAlbum: ${song.albumName || 'Unknown'}\n\n${lyricsText}\n\nProvider: EliteProTech`);
      } catch (error) {
        console.error('[EliteProTech Lyrics] ', error.message);
        return replygcxlicon('Lyrics search is temporarily unavailable.');
      }
    }
    
  }
}

module.exports = { commands, handler };
