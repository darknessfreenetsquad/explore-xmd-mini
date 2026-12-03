// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["animebite"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      await XliconStickWait();
      try {
          let waifudd = await axios.get(`https://waifu.pics/api/sfw/bite`);
          await XliconBotInc.sendMessage(m.chat, {
              image: { url: waifudd.data.url },
              caption: `Hi ${m.pushName} 👋\n_*Here is the result of ${command} 📜✨*_`
          }, { quoted: m });
      } catch (error) {
          console.error('Error fetching AnimeBite image:', error);
          replygcxlicon('⚠️ An error occurred while fetching the image. Please try again later.');
      }
    }
    
  }
}

module.exports = { commands, handler };
