// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["yta2"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        if (!text) return replygcxlicon(`❌ *Example:* ${prefix + command} youtube_url`);
        if (!text.includes('youtu')) return replygcxlicon('⚠️ *The URL does not contain results from YouTube!*');
        XliconStickWait();
    
        try {
            const apiUrl = `${global.api}downloader/yt-audio?apikey=${global.id}&url=${encodeURIComponent(text)}`;
            const response = await axios.get(apiUrl);
            const hasil = response.data;
    
            // Check if audio URL is available
            if (!hasil.result || !hasil.result.audio) {
                throw new Error('❌ *No audio download link found.*');
            }
    
            const audioLink = hasil.result.audio;
            const caption = `*_DOWNLOADED BY 𝙀𝙓𝙋𝙇𝙊𝙍𝙀 𝙈𝘿_*\n\n🎵 *Title*: _${hasil.result.title}_\n✨ *Enjoy your audio!* 🎶\n🔥 *© 𝙍𝙀𝘿𝘿𝙍𝘼𝙂𝙊𝙉-𝘿𝙁𝙎* 💻`;
    
            // Send caption to the user
            await replygcxlicon(caption);
    
            // Send the audio using the correct variable `audioLink`
            await XliconBotInc.sendMessage(m.chat, {
                audio: { url: audioLink },
                mimetype: 'audio/mp4' // Adjust mimetype if necessary
            }, { quoted: m });
        } catch (error) {
            console.error('Error in yta2 command:', error);
            replygcxlicon('⚠️ *An error occurred while processing the audio.*');
        }
    }
    
  }
}

module.exports = { commands, handler };
