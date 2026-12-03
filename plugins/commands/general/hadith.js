// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["hadith"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
          const apiUrl = `https://api.lolhuman.xyz/api/hadits/detail/Sunan_Tirmidzi/1769?apikey=${process.env.LOLHUMAN_API_KEY || ''}`;
        
          try {
            // Fetch Hadith details from the API
            let response = await fetch(apiUrl);
            let data = await response.json();
        
            if (data.status !== 200) {
              return await XliconBotInc.sendText(m.chat, "Failed to fetch Hadith details.");
            }
        
            // Extract the Hadith text and ID
            let hadith = data.result['1'];
            let hadithText = hadith.nass;
        
            // Delay function to throttle requests
            function delay(ms) {
              return new Promise(resolve => setTimeout(resolve, ms));
            }
        
            // Translate function with retry logic
            async function translateText(text, targetLang) {
              let retries = 5;
              while (retries > 0) {
                try {
                  await delay(500); // Delay between requests
                  let result = await translate(text, { to: targetLang });
                  return result.text;
                } catch (error) {
                  console.error('Translation error:', error);
                  if (error.message.includes('TooManyRequestsError')) {
                    await delay(10000); // Wait for 10 seconds before retrying
                  } else {
                    return text; // Return original text if translation fails
                  }
                  retries -= 1;
                }
              }
              return text; // Return original text if all retries fail
            }
        
            // Translate the Hadith text to Urdu
            let translatedHadith = await translateText(hadithText, 'ur');
        
            // Create the caption with translations
            let captionText = `
        *Hadith ID:* ${hadith.id}
        
        ❃ Original Text:
        ${hadithText}
        
        ❃ Translated Text (Urdu):
        ${translatedHadith}
        `.trim();
        
            // Send the image with caption directly
            const imageUrl = 'https://i.ibb.co/8NksWfT/ISLAM-IMAGE.png'; // Replace with the actual image URL
            await XliconBotInc.sendMessage(m.chat, {
              image: { url: imageUrl },
              caption: captionText // Directly use captionText here
            });
        
          } catch (error) {
            console.error('Error fetching or processing Hadith:', error);
            return await XliconBotInc.sendText(m.chat, "An error occurred while fetching the Hadith.");
          }
        }
        
  }
}

module.exports = { commands, handler };
