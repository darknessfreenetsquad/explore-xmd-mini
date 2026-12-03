// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["animeawoo"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      await XliconStickWait();
    
      try {
          // Fetch Awoo image from the waifu.pics API
          waifudd = await axios.get(`https://waifu.pics/api/sfw/awoo`);
    
          // Send the image with a caption
          await XliconBotInc.sendMessage(m.chat, {
              image: { url: waifudd.data.url },
             caption: `Hi ${m.pushName} 👋\n_*Here is the result of ${command} 📜✨*_`
          }, { quoted: m });
    
      } catch (error) {
          console.error('Error fetching AnimeAwoo image:', error);
          replygcxlicon('⚠️ An error occurred while fetching the image. Please try again later.');
      }
    }
    
  }
}

module.exports = { commands, handler };
