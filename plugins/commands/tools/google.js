// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["google"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!q) return replygcxlicon(`❗ Example : ${prefix + command} ${botname}`);
    
      await XliconStickWait(); // Show loading message or animation
    
      const axios = require('axios');
      
      try {
        // Perform the GET request to the custom search API
        const searchUrl = `https://aemt.uk.to/googlesearch?query=${encodeURIComponent(text)}`;
        const response = await axios.get(searchUrl);
    
        if (response.data.result.length === 0) {
          return replygcxlicon(`❌ *No results found for* "${text}".`);
        }
    
        let resultText = `🔍 *Google Search Results for*: ${text}\n\n`;
    
        // Loop through the search results and format them with emojis
        for (let g of response.data.result) {
          resultText += `✨ *Title*: ${g.title} 📑\n`;
          resultText += `📝 *Description*: ${g.description}\n`;
          resultText += `🔗 *Link*: [Click Here](${g.link}) 🌐\n\n`;
          resultText += `────────────────────────\n\n`;
        }
    
        // Send the formatted response
        return replygcxlicon(resultText);
    
      } catch (err) {
        console.error('Error fetching Google search results:', err.message);
        return replygcxlicon('⚠️ *Error*: Could not fetch results. Please try again later.');
      }
    }
    
  }
}

module.exports = { commands, handler };
