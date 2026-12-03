// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["tiktokstalk"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    if (!text) return replygcxlicon(`Please provide a TikTok username.`);
    
    const username = text;
    const apiUrl = `${global.api}stalking/tiktok-user2?apikey=${global.id}&user=${username}`;
    
    try {
      // Fetch TikTok user data
      let res = await fetchJson(apiUrl);
      
      if (!res.status) {
        await XliconBotInc.sendMessage(m.chat, { text: '❌ Unable to fetch data. Please try again later.' }, { quoted: m });
        return;
      }
    
      const user = res.result;
      let txt = `
    ┌──「 *TIKTOK STALK* 」
    ▢ *🔖 Name:* ${user.nickname}
    ▢ *🔖 Username:* ${user.username}
    ▢ *👥 Followers:* ${user.followerCount}
    ▢ *🫂 Following:* ${user.followingCount}
    ▢ *💖 Hearts:* ${user.heartCount}
    ▢ *📌 Description:* ${user.signature || 'No description available.'}
    ▢ *🔗 Link:* https://tiktok.com/${user.username}
    └────────────`;
    
      // Send the message with user profile image
      await XliconBotInc.sendMessage(m.chat, { image: { url: user.avatarLarger }, caption: txt }, { quoted: m });
    
    } catch (error) {
      console.error('Error fetching TikTok user data:', error.message);
      await XliconBotInc.sendMessage(m.chat, { text: '❌ An error occurred while processing the request. Please try again later.' }, { quoted: m });
    }
    }
    
  }
}

module.exports = { commands, handler };
