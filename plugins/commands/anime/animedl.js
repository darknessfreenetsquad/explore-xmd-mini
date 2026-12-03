// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["animedl"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!isPremium) return replyprem(mess.premium);
      if (!text) return replygcxlicon(`Example: ${prefix + command} one-piece,1`);
    
      await XliconStickWait();
    
      try {
          const [animeId, episode] = text.split(',');
          if (!animeId || !episode) {
              return replygcxlicon('Invalid format. Please use: .animedl <anime-id>,<episode-number>');
          }
    
          const formattedText = `${animeId.trim()}-episode-${episode.trim()}`;
          const apiUrls = [
              `https://api2.abrahamdw882.workers.dev/download/${formattedText}`,
              `https://abra.abrahamdw882.workers.dev/download/${formattedText}`,
              `https://api1.toontamilindia.workers.dev/download/${formattedText}`
          ];
    
          let videoUrl = '';
          for (let apiUrl of apiUrls) {
              try {
                  const response = await axios.get(apiUrl);
                  if (response.status === 200) {
                      const json = response.data;
                      const keys = Object.keys(json.results);
                      if (keys.length >= 2) {
                          videoUrl = json.results[keys[1]]; // First fallback to the second result
                      }
                      if (!videoUrl && keys.length >= 1) {
                          videoUrl = json.results[keys[0]]; // Fallback to the first result if second isn't available
                      }
                      if (videoUrl) break;
                  }
              } catch (error) {
                  console.warn(`Failed to fetch from ${apiUrl}:`, error);
              }
          }
    
          if (!videoUrl) {
              return replygcxlicon('❌ No video link found. Please check the ID and episode number, and try again.');
          }
    
          // Prepare video details message
          const animeName = animeId.replace(/-/g, ' ');
          const caption = `📹 *Anime Video Downloaded*\n\n🌐 *Anime Website:* _Gogoanime_\n📂 *Anime Name:* _${animeName}_\n📅 *Episode No:* _${episode.trim()}_\n🆔 *Episode Id:* _${formattedText}_\n🌐 *Resolution:* _Auto_\n📜 *Subtitles Language:* _English_\n💻 *Server:* _Kali Linux_\n📅 *Download Date:* _${new Date().toLocaleDateString()}_\n⏰ *Download Time:* _${new Date().toLocaleTimeString()}_\n📥 *Downloaded By:* _𝙀𝙓𝙋𝙇𝙊𝙍𝙀 𝙈𝘿_\n👤 *Feature By:* _Salman Ahmad_`;
    
          // Send video and details
          await XliconBotInc.sendMessage(m.chat, {
              video: { url: videoUrl },
              caption: caption
          }, { quoted: m });
    
          await XliconBotInc.sendMessage(m.chat, { react: { text: "☑️", key: m.key } });
    
      } catch (error) {
          console.error('Error fetching video:', error);
          await XliconBotInc.sendMessage(m.chat, { react: { text: "✖️", key: m.key } });
          replygcxlicon('❌ An error occurred while fetching the video. Please try again later.');
      }
    }
    
  }
}

module.exports = { commands, handler };
