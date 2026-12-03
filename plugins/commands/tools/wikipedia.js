// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["wikipedia","wiki"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return await replygcxlicon('❗ Enter what you want to search for on Wikipedia');
    
      try {
          // Fetch Wikipedia page content
          const link = await axios.get(`https://en.wikipedia.org/wiki/${text}`);
          const $ = cheerio.load(link.data);
    
          // Extract title and summary
          let wik = $('#firstHeading').text().trim();
          let resulw = $('#mw-content-text > div.mw-parser-output').find('p').text().trim();
    
          // Create a message body with the title and summary
          let message = `▢ *Wikipedia Search Result* 🧐\n\n`;
          message += `‣ *Title*: ${wik} 📚\n\n`;
          message += `${resulw} 📖\n`;
    
          // Send the response message
          await replygcxlicon(message);
    
      } catch (e) {
          console.error(e);
          await replygcxlicon('⚠️ No results found or failed to fetch data. Try again later!');
      }
    }
    
  }
}

module.exports = { commands, handler };
