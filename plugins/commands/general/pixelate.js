// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["pixelate"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!isMedia) return replygcxlicon("Where Is The Image");
      
      let media = await XliconBotInc.downloadAndSaveMediaMessage(quoted);
      let mediaUrl = await handleMediaUpload(m, mime);  // Call the media upload function
    
      if (mediaUrl.startsWith("http")) {  // If media was successfully uploaded
        XliconBotInc.sendMessage(m.chat, {
          image: { url: `https://bk9.fun/maker/pixelate?url=${mediaUrl}&no=10` },
          caption: "Here you go!"
        }, { quoted: m });
      } else {
        replygcxlicon(mediaUrl);  // If the response was an error message
      }
    }
    
  }
}

module.exports = { commands, handler };
