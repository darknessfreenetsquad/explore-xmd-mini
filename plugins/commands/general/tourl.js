// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["tourl"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!isMedia) return replygcxlicon("Where Is The Media?");
      XliconStickWait();
      let media = await XliconBotInc.downloadAndSaveMediaMessage(quoted);
      let mediaUrl = await handleMediaUpload(m, mime);  // Call the media upload function
    
      if (mediaUrl.startsWith("http")) {  // If media was successfully uploaded
        replygcxlicon('Url : ' + mediaUrl);  // Reply with the media URL
      } else {
        replygcxlicon(mediaUrl);  // If the response was an error message
      }
    }
    
  }
}

module.exports = { commands, handler };
