// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["bilibili"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            if (!isPremium) return replyprem(mess.premium);
            if (!text) return replygcxlicon(`Example : ${prefix + command} https://www.bilibili.com/video/BV1cy4y1k7A2`);
            await XliconStickWait();
            try {
              // Fetch video information from the Bilibili API
              const response = await axios.get(`https://api.nexoracle.com/downloader/bilibili?apikey=${process.env.NEXORACLE_API_KEY || ''}&url=${encodeURIComponent(text)}`);
          
              if (response.status !== 200 || !response.data.result || !response.data.result.medias || response.data.result.medias.length === 0) {
                return replygcxlicon('❌ No video found. Please check the URL and try again.');
              }
          
              const video = response.data.result.medias.find(media => media.videoAvailable) || response.data.result.medias[0];
              const videoUrl = video.url;
          
              // Prepare message with video details
              const caption = `📹 *Bilibili Video Downloaded*\n\n📂 Title: ${response.data.result.title}\n📅 Duration: ${response.data.result.duration}\n👤 Uploader: ${response.data.result.uploader}`;
          
              // Send video message
              await XliconBotInc.sendMessage(m.chat, {
                video: { url: videoUrl },
                caption: caption
              }, { quoted: m });
          
            } catch (error) {
              console.error('Failed to fetch video:', error);
              replygcxlicon('❌ An error occurred while fetching the video. Please try again later.');
            }
          }
          
  }
}

module.exports = { commands, handler };
