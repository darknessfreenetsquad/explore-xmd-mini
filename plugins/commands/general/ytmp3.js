// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["ytmp3","ytaudio","ytplayaudio"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon(`📌 *Example:* ${prefix + command} youtube_url`);
      if (!text.includes('youtu')) return replygcxlicon('❌ *The URL does not contain results from YouTube!*');
      
      try {
          const hasil = await ytMp3(text); // Use the primary ytMp3 function
          XliconStickWait();
          
          await XliconBotInc.sendMessage(m.chat, {
              audio: { url: hasil.result },
              mimetype: 'audio/mpeg',
              contextInfo: {
                  externalAdReply: {
                      title: hasil.title,
                      body: hasil.channel,
                      previewType: 'PHOTO',
                      thumbnailUrl: hasil.thumb,
                      mediaType: 1,
                      renderLargerThumbnail: true,
                      sourceUrl: text
                  }
              }
          }, { quoted: m });
    
          replygcxlicon(`🎧 *Now Playing:* ${hasil.title}\n` +
                        `🎬 *Channel:* ${hasil.channel}\n` +
                        `📅 *Uploaded On:* ${hasil.uploadDate}\n` +
                        `💾 *Size:* ${hasil.size}\n\n` +
                        `🔻 *Enjoy the music!* 🔻`);
      } catch (err) {
          console.error('❌ Error downloading audio:', err); // Log any errors
          replygcxlicon('⚠️ *Error:* Could not download the audio.');
      }
    }
    
  }
}

module.exports = { commands, handler };
