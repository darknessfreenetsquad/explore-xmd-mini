// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["truecaller"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      let phoneNumber = '';
    
      // Determine the phone number from text, quoted message, or mentioned user
      if (text) {
        phoneNumber = text.replace(/[^0-9]/g, '');
      } else if (m.quoted) {
        phoneNumber = m.quoted.sender.replace(/[^0-9]/g, '');
      } else if (m.mentionedJid && m.mentionedJid[0]) {
        phoneNumber = m.mentionedJid[0].replace(/[^0-9]/g, '');
      } else {
        return await XliconBotInc.sendText(m.chat, "Please provide a number in international format without +, quote a user, or mention a user.");
      }
    
      try {
        const installationId = 'a1i0Z--jzbJC6kx-2_s3OMNW2X7O2Qe3ca-XwmHexijCBA6MNKAO2ciUw756zhWj';
        const apiUrl = `https://truecaller-api.vercel.app/search?phone=${encodeURIComponent(phoneNumber)}&id=${installationId}`;
    
        let response = await fetch(apiUrl);
        if (!response.ok) {
          throw new Error(`API request failed with status ${response.status}`);
        }
    
        let json = await response.json();
        json.creator = 'XLICON'; // Change creator to Xlicon
    
        let details = '';
        for (let prop in json) {
          if (prop === 'flagURL') continue;
    
          if (prop === 'addresses') {
            details += `⚝ *${prop}:*\n`;
            for (let addressProp in json[prop][0]) {
              details += `  ⚝ *${addressProp}:* ${json[prop][0][addressProp]}\n`;
            }
          } else if (prop === 'countryDetails') {
            details += `⚝ *${prop}:*\n`;
            for (let countryProp in json[prop]) {
              if (Array.isArray(json[prop][countryProp])) {
                details += `  ⚝ *${countryProp}:* ${json[prop][countryProp].join(', ')}\n`;
              } else {
                details += `  ⚝ *${countryProp}:* ${json[prop][countryProp]}\n`;
              }
            }
          } else {
            if (prop !== 'flagURL') {
              details += `⚝ *${prop}:* ${json[prop]}\n`;
            }
          }
        }
    
        // Send the details message with an image link
        const imageUrl = 'https://i.ibb.co/xz5JwB6/Xlicon-Pic.jpg';
    
        await XliconBotInc.sendMessage(m.chat, {
          image: { url: imageUrl },
          caption: details,
          mentions: [m.sender]
        });
    
      } catch (error) {
        console.error('API Fetch Error:', error);
        return await XliconBotInc.sendText(m.chat, "An error occurred while fetching the phone details. Please try again.");
      }
    }
    
  }
}

module.exports = { commands, handler };
