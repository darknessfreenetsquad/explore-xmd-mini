// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["itunes"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon('Please provide a song name 🎶');
    await XliconStickWait()
      try {
        let res = await fetch(`https://api.popcat.xyz/itunes?q=${encodeURIComponent(text)}`);
        if (!res.ok) {
          throw new Error(`API request failed with status ${res.status}`);
        }
        let json = await res.json();
        console.log('JSON response:', json);
    
        let songInfo = 
        `*Song Information* 🎵\n
    • *Name:* ${json.name}\n
    • *Artist:* ${json.artist}\n
    • *Album:* ${json.album}\n
    • *Release Date:* ${json.release_date}\n
    • *Price:* ${json.price} 💲\n
    • *Length:* ${json.length} ⏳\n
    • *Genre:* ${json.genre}\n
    • *URL:* ${json.url}`;
    
        // Check if thumbnail is present, then send it with songInfo as caption
        if (json.thumbnail) {
          let imageMessage = await prepareWAMessageMedia({ image: { url: json.thumbnail } }, { upload: XliconBotInc.waUploadToServer });
          await XliconBotInc.sendMessage(m.chat, { image: { url: json.thumbnail }, caption: songInfo }, { quoted: m });
        } else {
          replygcxlicon(songInfo);
        }
      } catch (error) {
        console.error(error);
        replygcxlicon('An error occurred while fetching the song details 😞');
      }
    }
    
  }
}

module.exports = { commands, handler };
