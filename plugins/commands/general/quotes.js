// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["quotes"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      // Fetch the quote from the API
      const quotexlicony = await axios.get('https://favqs.com/api/qotd');
      const quoteText = quotexlicony.data.quote.body;
      const quoteAuthor = quotexlicony.data.quote.author;
    
      // Prepare the quote text as a caption
      const textquotes = `💬 *Quote:* ${quoteText}\n\n👤 *Author:* ${quoteAuthor}`;
    
      // Image URL to use
      const imageUrl = 'https://i.ibb.co/xz5JwB6/Xlicon-Pic.jpg';
    
      // Send the quote with the image directly from the URL
      await XliconBotInc.sendMessage(m.chat, {
          image: { url: imageUrl },
          caption: textquotes,
          quoted: m
      });
    }
    
  }
}

module.exports = { commands, handler };
