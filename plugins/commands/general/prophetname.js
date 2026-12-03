// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["prophetname"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
          try {
            // Define the API URL
            const apiUrl = `${global.api}islamic/prophet-names?apikey=${global.id}`;
        
            // Fetch data from the API
            let response = await fetch(apiUrl);
            let data = await response.json();
        
            // Check if the request was successful
            if (data.status !== 200) {
              return await XliconBotInc.sendText(m.chat, "Failed to fetch Prophet's name.");
            }
        
            // Extract the Prophet's name
            let prophetName = data.result.name;
        
            // Create the message content
            let captionText = `
        *Prophet's Name:*
        ${prophetName}
        `.trim();
        
            // Now send the image with the last reply
            const imageUrl = 'https://i.ibb.co/8NksWfT/ISLAM-IMAGE.png'; // Replace with the actual image URL
            await XliconBotInc.sendMessage(m.chat, {
              image: { url: imageUrl },
              caption: captionText // Directly use captionText here
            });
        
          } catch (error) {
            console.error('Error fetching Prophet\'s name:', error);
            return await XliconBotInc.sendText(m.chat, "An error occurred while fetching the Prophet's name.");
          }
        }
        
  }
}

module.exports = { commands, handler };
