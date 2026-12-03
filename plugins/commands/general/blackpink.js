// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["blackpink"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    await XliconStickWait(); // Notify the user that the bot is processing
      var notnot = JSON.parse(fs.readFileSync('./src/media/randompics/blackpink.json')); // Load Blackpink images
      var hasil = pickRandom(notnot); // Pick a random Blackpink image
      XliconBotInc.sendMessage(m.chat, {
        caption: `💖 *Blackpink Image* 💥\nHere's a fabulous Blackpink moment! 🎶💃🕺\nEnjoy the K-pop vibes! 😍🔥`,
        image: { url: hasil.url },
      }, { quoted: m }); // Send the Blackpink image to the chat
    
  }
}

module.exports = { commands, handler };
