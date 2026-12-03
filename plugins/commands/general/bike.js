// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["bike"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    await XliconStickWait(); // Notify the user that the process is starting
      var notnot = JSON.parse(fs.readFileSync('./src/media/randompics/bike.json')); // Load bike image data
      var hasil = pickRandom(notnot); // Pick a random image from the JSON
      XliconBotInc.sendMessage(m.chat, { caption: mess.success, image: { url: hasil.url } }, { quoted: m }); // Send the image to the chat
      
  }
}

module.exports = { commands, handler };
