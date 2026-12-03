// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["yta"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) {
        return replygcxlicon(`❗ *Example:* ${prefix + command} youtube_url`);
      }
    
      if (!text.includes('youtu')) {
        return replygcxlicon('❌ *The URL does not contain results from YouTube!*');
      }
    
      await XliconStickWait(); // Show loading indicator
    
      try {
        // Fetch data from the new API
        const response = await axios.get(`https://bk9.fun/download/ytmp3?url=${encodeURIComponent(text)}`);
        const data = response.data;
    
        if (!data.status || !data.BK9.downloadUrl || data.BK9.downloadUrl.length === 0) {
          return replygcxlicon('⚠️ *Error fetching audio from the URL.*');
        }
    
        // Get the highest quality audio link
        const bestQualityAudio = data.BK9.downloadUrl[data.BK9.downloadUrl.length - 1];
    
        // Send the audio directly
        await XliconBotInc.sendMessage(m.chat, {
          audio: { url: bestQualityAudio.link },
          mimetype: 'audio/mpeg',
          fileName: `${bestQualityAudio.title}.mp3`
        }, { quoted: m });
    
      } catch (error) {
        console.error('Error processing YTA command:', error);
        return replygcxlicon('❌ *An error occurred while processing your request.*');
      }
    }
    
  }
}

module.exports = { commands, handler };
