// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["yomamajoke"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      try {
          // Fetch a yo mama joke from the API
          let res = await fetch(`https://yomamaindra.onrender.com/jokes`);
    
          if (!res.ok) {
              throw new Error(`API request failed with status ${res.status}`);
          }
    
          let json = await res.json();
    
          // Extract the joke from the response
          let yoMamaJoke = `${json.joke}`;
    
          // Image URL to use
          const imageUrl = 'https://i.ibb.co/xz5JwB6/Xlicon-Pic.jpg';
    
         
          // Send the message with the image and caption
          await XliconBotInc.sendMessage(m.chat, {
              image: { url: imageUrl },
              caption: `*Yo Mama Joke 😂:*\n\n${yoMamaJoke}`,
              footer: global.footer
          });
      } catch (error) {
          console.error('API Fetch Error:', error);
          await XliconBotInc.sendText(m.chat, "An error occurred while fetching the joke. Please try again.");
      }
    }
    
  }
}

module.exports = { commands, handler };
