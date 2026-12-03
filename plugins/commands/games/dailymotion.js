// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["dailymotion"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            if (!isPremium) return replyprem(mess.premium);
            if (!text) return replygcxlicon(`Example : ${prefix + command} https://dai.ly/x9492ja`);
            await XliconStickWait();
            try {
              // Ensure global.api is an absolute URL
              const apiUrl = new URL(`${global.api}downloader/dailymotion?apikey=${global.id}&url=${encodeURIComponent(text)}`);
          
              // Fetch video information from Dailymotion API
              const response = await fetch(apiUrl.toString());
              const json = await response.json();
          
              // Check if the response contains video data
              if (!json || !json.result || json.result.length === 0) {
                return replygcxlicon('❌ Failed to fetch video. Please try again.');
              }
          
              // Access the first result
              const videoInfo = json.result[0];
          
              // Choose the best quality video available from formats
              const bestQualityVideo = videoInfo.formats.find(format => format.format_id === 'hls-1080') || 
                                       videoInfo.formats.find(format => format.format_id === 'hls-720') || 
                                       videoInfo.formats[videoInfo.formats.length - 1]; // fallback to the lowest
          
              const videoUrl = bestQualityVideo.url;
          
              // Send a reaction to indicate the start of the download
              await XliconBotInc.sendMessage(m.chat, { react: { text: "⏱️", key: m.key } });
          
              // Send the video
              await XliconBotInc.sendMessage(m.chat, {
                video: { url: videoUrl },
                caption: `📹 *Dailymotion Video Downloaded*\n\n📂 Title: ${videoInfo.title}\n📅 Duration: ${videoInfo.duration_string}\n🌐 Source: ${videoInfo.source}`
              }, { quoted: m });
          
              // Send a reaction to indicate the download is complete
              await XliconBotInc.sendMessage(m.chat, { react: { text: "☑️", key: m.key } });
          
            } catch (err) {
              console.error(err);
              await XliconBotInc.sendMessage(m.chat, { react: { text: "✖️", key: m.key } });
              replygcxlicon('❌ An error occurred while fetching the video. Please try again later.');
            }
          }
          
  }
}

module.exports = { commands, handler };
