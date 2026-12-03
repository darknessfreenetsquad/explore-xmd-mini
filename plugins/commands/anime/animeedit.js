// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["animeedit","amv"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      XliconStickWait(); // Indicate that the bot is processing the request
    
      try {
          // List of available API URLs
          const apiUrls = [
              'https://aemt.uk.to/download/storyanime',
              'https://meitang.xyz/download/storyanime',
              'https://btch.us.kg/download/storyanime',
              'https://api.tioo.eu.org/download/storyanime',
              'https://api.tioprm.eu.org/download/storyanime'
          ];
    
          // Select a random API URL
          const randomApiUrl = apiUrls[Math.floor(Math.random() * apiUrls.length)];
    
          // Fetch anime status video from the selected API
          const response = await axios.get(randomApiUrl, {
              headers: {
                  accept: 'application/json' // Set the accept header to request JSON response
              }
          });
          console.log('API Response:', response.data); // Log the response for debugging
    
          // Check if the response is successful and contains the result
          if (!response.data.status || !response.data.result) {
              throw new Error('Failed to fetch anime status video.');
          }
    
          const { title, url } = response.data.result;
    
          // Prepare caption and send video
          const caption = `🎬 *Enjoy your Anime Edit!* ✨`;
    
          await XliconBotInc.sendMessage(m.chat, {
              video: { url: url },
              caption: caption,
              mimetype: 'video/mp4', // Specify the MIME type
          }, { quoted: m });
      } catch (error) {
          console.error('Error in storyanime command:', error.message); // Log specific error message
          replygcxlicon('⚠️ An error occurred while fetching the anime status video.');
      }
    }
    
  }
}

module.exports = { commands, handler };
