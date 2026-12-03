// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["scores","score"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        if (!args[0]) {
          return replygcXlicon(
            `⚠️ *Cricbuzz match Link is required*. Type *${prefix}matches* to get links...`
          );
        }
    
        let res = await fetchJson(
          `https://api-smd.onrender.com/api/score?url=${args[0]}`
        );
        if (res.error) {
          return replygcXlicon("❌ *No Data Found or Invalid URL...*");
        }
    
        let txt = `🏏 *Match Summary:*\n\n*${res.results.names}*\n\n`;
        txt += `📝 *Details:*\n`;
        res.results.details.forEach(detail => {
          txt += `📌 ${detail}\n`;
        });
        txt += `\n*Summary*: ${res.results.preview}`;
    
        replygcxlicon(txt);
      }
      
  }
}

module.exports = { commands, handler };
