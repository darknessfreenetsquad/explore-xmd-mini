// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["pinterestdl","pindl"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
              if (!text) {
                return replygcxlicon(`❗ *Example:* ${prefix + command} pinterest_url`);
              }
            
              const pinterestUrl = text.trim();
            
              XliconStickWait();
            
              try {
                // Fetch the download details for the Pinterest link (image or video)
                const downloadApiUrl = `https://btch.us.kg/download/pindl?url=${encodeURIComponent(pinterestUrl)}`;
                const response = await axios.get(downloadApiUrl);
            
                if (response.data.status === true && response.data.result.success) {
                  const mediaType = response.data.result.data.media_type;
                  const downloadUrl = mediaType === 'image' ? response.data.result.data.image : response.data.result.data.video;
            
                  if (downloadUrl) {
                    if (mediaType === 'video/mp4') {
                      // Send video message if it's a video
                      await XliconBotInc.sendMessage(m.chat, {
                        video: { url: downloadUrl },
                        caption: `🎉 *Video from your Pinterest link*`
                      }, { quoted: m });
                    } else {
                      // Send image message if it's an image
                      await XliconBotInc.sendMessage(m.chat, {
                        image: { url: downloadUrl },
                        caption: `🎉 *Image from your Pinterest link*`
                      }, { quoted: m });
                    }
                  } else {
                    return replygcxlicon("⚠️ *No media found for the provided Pinterest URL.*");
                  }
                } else {
                  return replygcxlicon("⚠️ *Failed to fetch media from Pinterest.*");
                }
              } catch (error) {
                console.error(error);
                return replygcxlicon("❌ *An error occurred while fetching data from Pinterest.*");
              }
            }
            
  }
}

module.exports = { commands, handler };
