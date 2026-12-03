// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["stickersearch"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon(`Example: ${m.prefix + command} kururmi`);
    await XliconStickWait()
      var js = await fetch(`https://dikaardnt.com/api/search/sticker?q=${q}`);
      var json = await js.json();
    
      let response = `
    ❗ *Note:* Bot will give random results. If the results don't match what you want, please try again using ${prefix + command} ${text}
    
    💼 *Title:* ${json[0].title}
    🔗 *Link:* ${json[0].url}
    ⭐ *Total Results:* ${json[0].total}
      `;
    
      if (json[0].url) {
        const imageUrl = 'https://i.ibb.co/xz5JwB6/Xlicon-Pic.jpg'; // URL for the image to send
        await XliconBotInc.sendMessage(m.chat, {
          image: { url: imageUrl },
          caption: response,
          mentions: [m.sender]
        });
      } else {
        replygcxlicon(`No results found for ${text}. Please try another search.`);
      }
    }
    
  }
}

module.exports = { commands, handler };
