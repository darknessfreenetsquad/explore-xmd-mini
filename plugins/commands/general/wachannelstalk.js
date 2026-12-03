// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["wachannelstalk"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    if (!text) return replygcxlicon(`*Where is the WhatsApp Channel URL?*\n_Example:_\n${prefix}${command} https://whatsapp.com/channel/0029VaGvk6XId7nHNGfiRs0m`);
    
    try {
      // Fetch WhatsApp channel data using the provided API
      const apiUrl = `${global.api}stalking/whatsapp-channel?apikey=${global.id}&url=${encodeURIComponent(text)}`;
      let api = await fetchJson(apiUrl);
    
      // Log the API response for debugging
      console.log('WhatsApp Channel API Response:', api);
    
      if (!api || api.status !== 200 || !api.result) {
        console.error('API response is invalid or no results found:', api);
        await XliconBotInc.sendMessage(m.chat, '❌ No results found on WhatsApp Channel. Please try again with a different URL.', { quoted: m });
        return;
      }
    
      // Prepare the response message with channel information
      const channelInfo = `*🌐 W H A T S A P P - C H A N N E L 🌐*\n\n` +
                          `• 🏷️ *Title*: ${api.result.title}\n` +
                          `• 📜 *Description*: ${api.result.description}\n` +
                          `• 👥 *Followers*: ${api.result.followers}\n` +
                          `• 🔗 *Channel Link*: ${text}`;
    
      // Send the channel info to the user
      await XliconBotInc.sendMessage(m.chat, { text: channelInfo }, { quoted: m });
    
      // Send the WhatsApp channel's image
      await XliconBotInc.sendMessage(m.chat, {
        image: { url: api.result.img },
        caption: `*Channel Image for ${api.result.title}*`
      }, { quoted: m });
    
    } catch (error) {
      console.error('Error fetching WhatsApp channel data:', error.message);
      await XliconBotInc.sendMessage(m.chat, { text: '❌ An error occurred while fetching the WhatsApp channel data. Please try again later.' }, { quoted: m });
    }
    }
    
  }
}

module.exports = { commands, handler };
