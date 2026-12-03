// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["jamiattirmidhi"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
          // Supported languages
          const languageNames = {
            'ar': 'Arabic',
            'ur': 'Urdu',
            'en': 'English',
            'id': 'Indonesian',
            'bn': 'Bengali',
            'tr': 'Turkish'
          };
        
          // If no language is specified, send the list of available languages
          if (!text || !Object.keys(languageNames).includes(text.toLowerCase())) {
            let languageList = 'Available languages for Hadith:\n\n';
            for (let lang in languageNames) {
              languageList += `- ${languageNames[lang]} (${lang})\n`;
            }
            languageList += `\nPlease specify a language using the format: \`jamiattirmidhi <language code>\` (e.g., \`jamiattirmidhi en\`)`;
            return await replygcxlicon(languageList); // Send with replygcxlicon for intermediate message
          }
        
          // Extract the language from the text (e.g., "en" from "jamiattirmidhi en")
          const lang = text.toLowerCase();
        
          // If the language is not valid, show the language options
          if (!languageNames[lang]) {
            let languageList = 'Available languages for Hadith:\n\n';
            for (let langCode in languageNames) {
              languageList += `- ${languageNames[langCode]} (${langCode})\n`;
            }
            languageList += `\nPlease choose a valid language.`;
            return await replygcxlicon(languageList); // Send with replygcxlicon for invalid language
          }
        
          // Generate a random Hadith number between 1 and 148
          const randomHadithNumber = Math.floor(Math.random() * 148) + 1;
        
          try {
            // Fetch the Hadith from the API
            let url = `${global.api}islamic/hadith-jami-at-tirmidhi?q=${randomHadithNumber}/${lang}&apikey=${global.id}`;
            let response = await fetch(url);
            let data = await response.json();
        
            // Check if the response is successful and contains Hadith data
            if (data.status === 200 && data.result && data.result.data && data.result.data.hadiths) {
              let hadiths = data.result.data.hadiths;
              if (hadiths.length > 0) {
                // Display the Hadith
                let hadith = hadiths[0];
                let captionText = `*Hadith Number:* ${hadith.hadithnumber}\n`
                                + `*Text:* ${hadith.text}\n`
                                + `*Book:* ${hadith.reference.book}\n`
                                + `*Hadith:* ${hadith.reference.hadith}\n`
                                + `*Grades:*\n${hadith.grades.map(grade => `  *${grade.name}:* ${grade.grade}`).join('\n')}`;
        
                
                // Now send the final message with the image and caption
                const imageUrl = 'https://i.ibb.co/8NksWfT/ISLAM-IMAGE.png'; // Replace with the actual image URL
                await XliconBotInc.sendMessage(m.chat, {
                  image: { url: imageUrl },
                  caption: captionText // Attach the Hadith caption to the image
                });
              } else {
                await XliconBotInc.sendText(m.chat, "*No Hadith found for the given query.*");
              }
            } else {
              await XliconBotInc.sendText(m.chat, "*Failed to fetch Hadith. Please try again later.*");
            }
          } catch (error) {
            await XliconBotInc.sendText(m.chat, "*Error occurred while fetching Hadith.*");
          }
        }
        
  }
}

module.exports = { commands, handler };
