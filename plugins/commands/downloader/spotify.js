// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["spotify"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon(`🎶 *Where is the Song Name?*\n_Example:_\n${prefix}${command} Rap God`);
    
      await XliconStickWait(); // Notify the user that the process is ongoing
    
      try {
        // Fetch Spotify metadata and download link
        const apiUrl = `https://api.neastooid.xyz/api/downloader/spotifydl?url=${encodeURIComponent(text)}`;
        const response = await axios.get(apiUrl);
    
        if (!response.data || !response.data.success || !response.data.metadata || !response.data.link) {
          return replygcxlicon('❌ *No results found on Spotify.* Please check the link or try again later.');
        }
    
        // Extract metadata and download link
        const metadata = response.data.metadata;
        const downloadLink = response.data.link;
    
        // Prepare the response message with song information
        const songInfo = `🎧 *S P O T I F Y - D L* 🎧
    
    ✨ *Title:* ${metadata.title}
    🎤 *Artist(s):* ${metadata.artists}
    📀 *Album:* ${metadata.album}
    🗓️ *Release Date:* ${metadata.releaseDate}`;
    
        // Send the song information to the user
        await XliconBotInc.sendMessage(m.chat, { text: songInfo }, { quoted: m });
    
        // Send the Spotify song as an audio message with external ad reply
        await XliconBotInc.sendMessage(m.chat, {
          audio: { url: downloadLink },
          mimetype: 'audio/mpeg',
          contextInfo: {
            externalAdReply: {
              title: metadata.title,
              body: `🎶 *By:* ${metadata.artists}`,
              thumbnailUrl: metadata.cover, // Album cover as the thumbnail
              sourceUrl: text, // The original Spotify link
              mediaType: 2,
              showAdAttribution: true,
              renderLargerThumbnail: true
            }
          }
        }, { quoted: m });
    
      } catch (error) {
        console.error('Error fetching Spotify data:', error);
        await XliconBotInc.sendMessage(m.chat, {
          text: '❌ *An error occurred while fetching Spotify data.* Please try again later.',
        }, { quoted: m });
      }
    }
    
  }
}

module.exports = { commands, handler };
