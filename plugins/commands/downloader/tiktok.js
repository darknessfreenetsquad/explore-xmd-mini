// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["tiktok","tiktokdown","ttdown","ttdl","tt","ttmp4","ttvideo","tiktokmp4","tiktokvideo"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon(`Example: ${prefix + command} url_tiktok`)
      if (!text.includes('tiktok.com')) return replygcxlicon('Url Tidak Mengandung Result Dari Tiktok!')
      const hasil = await tiktokDl(text);
      XliconStickWait()
      if (hasil.size_nowm) {
        await XliconBotInc.sendFileUrl(m.chat, hasil.data[1].url, `*📍Title:* ${hasil.title}\n*⏳Duration:* ${hasil.duration}\n*🎃Author:* ${hasil.author.nickname} (@${hasil.author.fullname})`, m)
      } else {
        for (let i = 0; i < hasil.data.length; i++) {
          await XliconBotInc.sendFileUrl(m.chat, hasil.data[i].url, `*🚀Image:* ${i+1}`, m)
        }
      }
    }
    
  }
}

module.exports = { commands, handler };
