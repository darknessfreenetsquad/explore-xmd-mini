// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["twitter","twitterdl"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        if (!args[0]) {
          return replygcxlicon(`📌 Example:\n*${prefix + command}* https://twitter.com/username/status/1234567890123456789`);
        }
    
        if (!isUrl(args[0]) || !args[0].includes('twitter.com')) {
          return replygcxlicon('❌ Invalid Twitter link!');
        }
    
        try {
          // Fetch data from the new Twitter downloader API
          const response = await axios.get(`https://api.siputzx.my.id/api/d/twitter?url=${encodeURIComponent(args[0])}`);
    
          if (!response.data || !response.data.status) {
            return replygcxlicon('❌ Unable to fetch data from the link. Please try again later.');
          }
    
          const { downloadLink, videoDescription, imgUrl } = response.data.data;
    
          // Prepare a response message
          const message = `
    🎥 *Twitter Video Download* 🎥
    
    📄 *Description:* ${videoDescription || "No description provided"}
    
    🔗 *Download Link:* ${downloadLink}
    
    ✨ *Enjoy your video!* 🎥\n🔥 *© 𝙍𝙀𝘿𝘿𝙍𝘼𝙂𝙊𝙉-𝘿𝙁𝙎* 💻
    
    `;
    
          // Send the message with the video download link
          await replygcxlicon(message);
    
          // Send the video itself in the chat
          await XliconBotInc.sendMessage(m.chat, {
            video: { url: downloadLink },
            mimetype: 'video/mp4',
            caption: message
          }, { quoted: m });
    
        } catch (error) {
          console.error(error);
          replygcxlicon('❌ *An error occurred while processing your request.*\nMake sure the link is valid and try again.');
        }
      }
      
  }
}

module.exports = { commands, handler };
