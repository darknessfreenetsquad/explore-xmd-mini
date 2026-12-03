// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["bible"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      const { translate } = require('@vitalets/google-translate-api')
      const BASE_URL = 'https://bible-api.com'
    
      try {
        // Extract the chapter number or name from the command text.
        let chapterInput = m.text.split(' ').slice(1).join('').trim()
        if (!chapterInput) {
          throw new Error(`Please specify the chapter number or name. Example: ${prefix + command} john 3:16`)
        }
    
        // Encode the chapterInput to handle special characters
        chapterInput = encodeURIComponent(chapterInput);
    
        // Make an API request to fetch the chapter information.
        let chapterRes = await fetch(`${BASE_URL}/${chapterInput}`)
        if (!chapterRes.ok) {
          throw new Error(`Please specify the chapter number or name. Example: ${prefix + command} john 3:16`)
        }
    
        let chapterData = await chapterRes.json();
    
        // Translate the chapter content into Hindi and English
        let translatedChapterHindi = await translate(chapterData.text, { to: 'hi', autoCorrect: true })
        let translatedChapterEnglish = await translate(chapterData.text, { to: 'en', autoCorrect: true })
    
        // Format the Bible chapter message
        let bibleChapter = `📖 *The Holy Bible*\n
    📜 *Chapter ${chapterData.reference}*\n
    Type: ${chapterData.translation_name}\n
    Number of verses: ${chapterData.verses.length}\n
    🔮 *Chapter Content (English):*\n
    ${translatedChapterEnglish.text}\n
    🔮 *Chapter Content (Hindi):*\n
    ${translatedChapterHindi.text}`
    
        // Send the formatted message using replygcxlicon
        return replygcxlicon(bibleChapter)
    
      } catch (error) {
        replygcxlicon(`Error: ${error.message}`)
      }
     }     
      
  }
}

module.exports = { commands, handler };
