// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["apksearch"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon(`Example: ${prefix + command} whatsapp`);
    await XliconStickWait()
      try {
        var js = await fetch(`https://dikaardnt.com/api/search/apk?q=${q}`);
        var json = await js.json();
    
        // Check if the API response status is false (indicating error)
        if (!json.status) {
          // Construct a message to notify the user
          const errorMsg = `
    ❗ *Error:* ${json.message}
    
    💬 For access, contact the owner:
    - *Full Contact:* ${json.owner.fullContact}
    - *WhatsApp:* ${json.owner.whatsapp}
    - *Telegram:* ${json.owner.telegram}
          `;
          return replygcxlicon(errorMsg); // Send error message to the user
        }
    
        // Proceed with normal processing if API call is successful
        var capt = `
    ❗ *Note:* Bot will give random results. If the results do not match what you want, please try again using ${prefix + command} ${text}
    
    💼 *Title:* ${json[0].package}
    🔗 *Link:* ${json[0].url}
    👤 *Developer:* ${json[0].developer}
    ⭐ *Rating:* ${json[0].rating}
        `;
    
        if (json[0].thumbnail) {
          const imageUrl = json[0].thumbnail; // Use the thumbnail URL from the API response
          await XliconBotInc.sendMessage(m.chat, {
            image: { url: imageUrl },
            caption: capt,
            mentions: [m.sender]
          });
        } else {
          // If no thumbnail is available, just send the message without image
          replygcxlicon(capt);
        }
    
      } catch (error) {
        console.error("Error:", error);
        return replygcxlicon(`❗ *Error:* Unable to fetch data at this time. Please try again later.`);
      }
    }
    
  }
}

module.exports = { commands, handler };
