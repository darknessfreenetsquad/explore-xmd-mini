// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["play","song"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      try {
        if (!text) return replygcxlicon(`🎵 *Example:* ${prefix + command} anime whatsapp status`);
    
        await XliconStickWait(); // Notify the user of processing
    
        // Perform a search using yts
        const yts = require("yt-search");
        let search = await yts(text);
    
        if (!search || search.videos.length === 0) {
          return replygcxlicon('❌ *No video found.* Please try with a different keyword.');
        }
    
        // Get the first video from the search results
        let video = search.videos[0];
    
        // Use the new API to fetch the audio details
        const apiUrl = `https://api.siputzx.my.id/api/d/ytmp3?url=${encodeURIComponent(video.url)}`;
        const response = await axios.get(apiUrl);
    
        if (!response.data || !response.data.status || !response.data.data || !response.data.data.dl) {
          return replygcxlicon('🚫 *Error fetching audio from the URL.* Please try again later.');
        }
    
        // Extract details from the API response
        const { title, dl } = response.data.data;
    
        // Prepare message with audio details
        const audioDetails = `🎶 *Title:* _${title}_\n` +
                             `🔗 *Link:* _${video.url}_`;
    
        // Send audio details
        await replygcxlicon(audioDetails);
    
        // Notify user that the audio is being downloaded
        await replygcxlicon('📥 *Downloading audio...*');
    
        // Send audio message
        await XliconBotInc.sendMessage(m.chat, {
          audio: { url: dl },
          mimetype: 'audio/mpeg', // Correct MIME type for MP3 audio
          fileName: `${title}.mp3` // Set a file name
        }, { quoted: m });
    
      } catch (error) {
        console.error("Error in play2/song2 command:", error);
        replygcxlicon("⚠️ *An error occurred while processing your request.* Please try again.");
      }
    }
    
  }
}

module.exports = { commands, handler };
