// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["play2","song2"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      try {
        if (!text) return replygcxlicon(`🎵 *Example:* ${prefix + command} anime whatsapp status`);
    
        await XliconStickWait(); // Notify the user of processing
    
        const directUrl = /^https?:\/\/(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/)[\w-]{6,}/i.test(text.trim())
          ? text.trim()
          : null;
        let video;
        if (directUrl) {
          video = { url: directUrl, title: directUrl, timestamp: 'Unknown' };
        } else {
          const yts = require("yt-search");
          const search = await yts(text);
          if (!search || search.videos.length === 0) {
            return replygcxlicon('❌ *No video found.* Please try with a different keyword.');
          }
          video = search.videos[0];
        }
    
        let audioData;
        try {
          const result = await requestKnightAudio({ url: video.url });
          audioData = {
            link: result.download,
            title: result.title || video.title,
            thumbnail: result.thumbnail || video.thumbnail,
            durationLabel: result.duration || video.timestamp || 'Unknown'
          };
        } catch (knightError) {
          console.warn('[EXPLORE MD] KnightBot audio unavailable; using BK9 fallback:', knightError.message);
          const apiUrl = `https://bk9.fun/download/ytmp3?url=${encodeURIComponent(video.url)}`;
          const response = await axios.get(apiUrl, { timeout: 20000 });
          const fallback = response.data?.BK9?.downloadUrl?.find(item => item.quality === '128');
          if (!response.data?.status || !fallback) {
            return replygcxlicon('🚫 *Error fetching audio from the available providers.* Please try again later.');
          }
          audioData = fallback;
        }
    
        const { link, title, thumbnail, durationLabel } = audioData;
    
        // Prepare message with audio details
        const audioDetails = `🎶 *Title:* _${title}_\n` +
                             `⏳ *Duration:* _${durationLabel}_\n` +
                             `🔗 *Link:* _${video.url}_`;
    
        // Send audio details
        await replygcxlicon(audioDetails);
    
        // Notify user that the audio is being downloaded
        await replygcxlicon('📥 *Downloading audio...*');
    
        // Send audio message
        await XliconBotInc.sendMessage(m.chat, {
          audio: { url: link },
          mimetype: 'audio/mpeg', // Correct MIME type for MP3
          fileName: `${String(title).replace(/[\\/:*?"<>|]/g, '_')}.mp3`,
          ...(thumbnail ? { contextInfo: { externalAdReply: { title, thumbnailUrl: thumbnail, sourceUrl: video.url, mediaType: 1 } } } : {})
        }, { quoted: m });
    
      } catch (error) {
        console.error("Error in play/song command:", error);
        replygcxlicon("⚠️ *An error occurred while processing your request.* Please try again.");
      }
    }
    
  }
}

module.exports = { commands, handler };
