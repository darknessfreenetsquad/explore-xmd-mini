// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["ytmp4","ytvideo","ytplayvideo"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon(`📌 *Example:* ${prefix + command} youtube_url`);
      if (!text.includes('youtu')) return replygcxlicon('❌ *The URL does not contain results from YouTube!*');
      
      try {
          const hasil = await ytMp4(text); // Use the primary ytMp4 function
          XliconStickWait();
    
          // Extract and format additional data
          const views = hasil.views ? hasil.views.toLocaleString() : "0";
          const likes = hasil.likes ? hasil.likes.toLocaleString() : "0";
          const dislikes = hasil.dislike ? hasil.dislike.toLocaleString() : "0";
    
          await XliconBotInc.sendMessage(m.chat, {
              video: { url: hasil.result },
              caption: `🎥 *Title:* ${hasil.title}\n` +
                       `📜 *Description:* ${hasil.desc || 'No description'}\n` +
                       `📺 *Channel:* ${hasil.channel}\n` +
                       `👁️ *Views:* ${views}\n` +
                       `👍 *Likes:* ${likes}\n` +
                       `👎 *Dislikes:* ${dislikes}\n` +
                       `📆 *Uploaded On:* ${hasil.uploadDate}\n\n` +
                       `💻 *SERVER:* KALI LINUX\n` +
                       `🔻 *DOWNLOADED BY 𝙀𝙓𝙋𝙇𝙊𝙍𝙀 𝙈𝘿 🔻*\n\n` +
                       `✨ *Enjoy your video!* ✨`
          }, { quoted: m });
      } catch (err) {
          console.error('❌ Error downloading video:', err); // Log any errors
          replygcxlicon('⚠️ *Error:* Could not download the video.');
      }
    }
    
  }
}

module.exports = { commands, handler };
