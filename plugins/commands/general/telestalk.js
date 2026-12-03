// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["telestalk"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    if (!text) return replygcxlicon(`*Where is the Telegram Username?*\n_Example:_\n${prefix}${command} ahmmikun`);
    
    try {
      // Fetch Telegram user data using the provided API
      const apiUrl = `${global.api}stalking/telegram-user?apikey=${global.id}&user=${encodeURIComponent(text)}`;
      let api = await fetchJson(apiUrl);
    
      // Log the API response for debugging
      console.log('Telegram API Response:', api);
    
      if (!api || api.status !== 200 || !api.result) {
        console.error('API response is invalid or no results found:', api);
        await XliconBotInc.sendMessage(m.chat, '❌ No results found on Telegram. Please try again with a different username.', { quoted: m });
        return;
      }
    
      // Prepare the response message with user information
      const userInfo = `*📱 T E L E G R A M - U S E R 📱*\n\n` +
                       `• 👤 *Name*: ${api.result.name}\n` +
                       `• 🆔 *Username*: ${api.result.username}\n` +
                       `• 📜 *Bio*: ${api.result.bio}\n` +
                       `• 🔗 *Profile Photo*: ${api.result.photo}`;
    
      // Send the user info to the user
      await XliconBotInc.sendMessage(m.chat, { text: userInfo }, { quoted: m });
    
      // Send the Telegram user's profile photo
      await XliconBotInc.sendMessage(m.chat, {
        image: { url: api.result.photo },
        caption: `*Profile Photo of ${api.result.name}*`
      }, { quoted: m });
    
    } catch (error) {
      console.error('Error fetching Telegram data:', error.message);
      await XliconBotInc.sendMessage(m.chat, { text: '❌ An error occurred while fetching the Telegram data. Please try again later.' }, { quoted: m });
    }
    }
    
  }
}

module.exports = { commands, handler };
