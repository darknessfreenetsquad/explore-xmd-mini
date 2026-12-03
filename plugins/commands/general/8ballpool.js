// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["8ballpool"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      await XliconStickWait();
      try {
          let waifudd = await axios.get(`https://nekos.life/api/v2/img/8ball`);
          await XliconBotInc.sendMessage(m.chat, {
              image: { url: waifudd.data.url },
              caption: `Hi ${m.pushName} 👋\n_*Here is the result of ${command} 📜✨*_`
          }, { quoted: m });
      } catch (error) {
          console.error('Error fetching 8BallPool image:', error);
          replygcxlicon('⚠️ An error occurred while fetching the image. Please try again later.');
      }
    }
    
  }
}

module.exports = { commands, handler };
