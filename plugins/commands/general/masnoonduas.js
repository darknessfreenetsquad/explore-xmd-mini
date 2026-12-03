// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["masnoonduas"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            // Read and parse the JSON file
            let src = JSON.parse(fs.readFileSync('./lib/doaharian.json', 'utf-8'));
        
            // Delay function to throttle requests
            function delay(ms) {
                return new Promise(resolve => setTimeout(resolve, ms));
            }
        
            // Translation function with retry logic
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
        
            // Create the caption with translations
            let caption = await Promise.all(src.map(async (v, i) => {
                // Translate title and translation to English
                let translatedTitle = await translateText(v.title, 'en');
                let translatedTranslation = await translateText(v.translation, 'en');
        
                return `
        *${i + 1}.* ${translatedTitle}
        
        ❃ Latin :
        ${v.latin}
        
        ❃ Arabic :
        ${v.arabic}
        
        ❃ Translate :
        ${translatedTranslation}
        `.trim();
            }));
        
            // Join all captions
            let captionText = caption.join('\n\n');
        
            // URL for the image (replace with actual image URL if necessary)
            const imageUrl = 'https://i.ibb.co/8NksWfT/ISLAM-IMAGE.png'; // Change this if needed
        
            // Send the caption along with the image
            await XliconBotInc.sendMessage(m.chat, {
                image: { url: imageUrl }, // Image URL
                caption: captionText // The translated text content
            });
        }
        
  }
}

module.exports = { commands, handler };
