// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["duas"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            if (!q) return replygcxlicon(`*Where is the text*\n\n*𝙴xample usage*\n*${prefix + command} <language id>*\n*${prefix + command} en*`);
        
            // Read and parse the JSON file
            let { result } = JSON.parse(fs.readFileSync('./lib/tahlil.json', 'utf-8'));
        
            // Extract language code from command arguments
            let lang = args[0] || 'en';
        
            // Translate and map the result to create captions
            let caption = await Promise.all(result.map(async (v, i) => {
                try {
                    // Translate title and translation to the specified language
                    let translatedTitleResponse = await translate(v.title, { to: lang, autoCorrect: true }).catch(err => {
                        console.error(`Error translating title: ${err}`);
                        return { text: v.title };
                    });
                    let translatedTitle = translatedTitleResponse.text || v.title;
        
                    let translatedTranslationResponse = await translate(v.translation, { to: lang, autoCorrect: true }).catch(err => {
                        console.error(`Error translating translation: ${err}`);
                        return { text: v.translation };
                    });
                    let translatedTranslation = translatedTranslationResponse.text || v.translation;
        
                    return `*${i + 1}.* ${translatedTitle}
        
        ❃ Arabic :
        ${v.arabic}
        
        ❃ Translate :
        ${translatedTranslation}
        `.trim();
                } catch (error) {
                    console.error(`Error translating text: ${error}`);
                    return `*${i + 1}.* ${v.title}
        
        ❃ Arabic :
        ${v.arabic}
        
        ❃ Translate :
        ${v.translation}
        `.trim();
                }
            })).then(captions => captions.join('\n\n'));
             // URL for each image (replace with actual URLs or dynamic URLs)
          const imageUrl = `https://i.ibb.co/8NksWfT/ISLAM-IMAGE.png`;
        
            // Send the caption along with an image
            await XliconBotInc.sendMessage(m.chat, {
                image: { url: imageUrl }, // Image URL
                caption: caption // The translated text content
            });
        }
        
  }
}

module.exports = { commands, handler };
