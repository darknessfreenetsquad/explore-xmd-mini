// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["traceanime"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      try {
          let q = m.quoted ? m.quoted : m;
          let mime = (q.msg || q).mimetype || q.mediaType || "";
          if (!mime.startsWith('image')) {
              return replygcxlicon("*Respond to an image*");
          }
          let data = await q.download();
          let image = await uploadImage(data);
          let apiUrl = `https://api.trace.moe/search?anilistInfo&url=${encodeURIComponent(image)}`;
          let response = await fetch(apiUrl);
          let result = await response.json();
          if (!result || result.error || result.result.length === 0) {
              return replygcxlicon("*Error: Could not track the anime.*");
          }
          let { anilist, from, to, similarity, video, episode } = result.result[0];
          let animeTitle = anilist.title ? anilist.title.romaji || anilist.title.native : "Unknown Title";
          let message = `*Anime:* ${animeTitle}\n`;
          if (anilist.synonyms && anilist.synonyms.length > 0) {
              message += `*Synonyms:* ${anilist.synonyms.join(", ")}\n`;
          }
          message += `*Similarity:* ${similarity.toFixed(2)}%\n`;
          message += `*Time:* ${formatDuration(from * 1000)} - ${formatDuration(to * 1000)}\n`;
          if (episode) {
              message += `*Episode:* ${episode}\n`;
          }
    
          // Send the video with anime information as the caption
          await XliconBotInc.sendMessage(m.chat, {
              video: { url: video },
              caption: message
          }, { quoted: m });
      } catch (error) {
          console.error("Error:", error);
          replygcxlicon("*Error: Could not track the anime or send the video.*");
      }
    }
    
  }
}

module.exports = { commands, handler };
