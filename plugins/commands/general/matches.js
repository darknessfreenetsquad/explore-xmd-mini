// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["matches","match","cricket"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        let res = await fetchJson(`https://api-smd.onrender.com/api/match`);
        const matches = res.results;
        console.log(matches);
    
        let outputMessage = ""; // Initialize the output message
        matches.forEach((match) => {
          // Change 'matches' to 'match'
          outputMessage += `🏏 *Match*: ${match.title}\n`;
          outputMessage += `🔗 *Link*: ${match.link}\n\n`;
        });
    
        replygcxlicon(
          `${outputMessage}\n\nType *${prefix}score cricbuzz link* to get detailed result...`
        );
      }
      
  }
}

module.exports = { commands, handler };
