// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["couplepp","ppcouple"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      let anu = require('../src/media/randompics/ppcouple.json'); // Load couple profile pictures
      let random = anu[Math.floor(Math.random() * anu.length)]; // Pick a random couple
      XliconBotInc.sendMessage(from, {
        image: { url: random.male },
        caption: `👨‍⚖️ *Couple Profile Picture for Male* 👨‍⚖️\n💑 Here is a profile picture for the male in a couple. Use it to show your love! 💖`,
      }, { quoted: m }); // Send male profile picture
    
      XliconBotInc.sendMessage(from, {
        image: { url: random.female },
        caption: `👩‍⚖️ *Couple Profile Picture for Female* 👩‍⚖️\n💖 Here is a profile picture for the female in a couple. Let your love shine! ✨`,
      }, { quoted: m }); // Send female profile picture
    }
    
  }
}

module.exports = { commands, handler };
