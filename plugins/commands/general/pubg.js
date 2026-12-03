// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["pubg"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    await XliconStickWait(); // Notify the user that the bot is processing
      var notnot = JSON.parse(fs.readFileSync('./src/media/randompics/pubg.json')); // Load PUBG images
      var hasil = pickRandom(notnot); // Pick a random PUBG image
      XliconBotInc.sendMessage(m.chat, {
        caption: `🎮 *PUBG Image* 🚨\nHere’s a cool PUBG image for you! Ready to drop into the battlefield? 🏆💥`,
        image: { url: hasil.url },
      }, { quoted: m }); // Send the PUBG image to the chat
    
  }
}

module.exports = { commands, handler };
