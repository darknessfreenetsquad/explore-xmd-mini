// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["totalfeature","totalfitur","totalcmd","totalcommand"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        const xeonfeature = () => {
            const fs = require('fs'); // Ensure `fs` is required
            const mytext = fs.readFileSync("./XliconV4.js").toString();
            const numUpper = (mytext.match(/case '/g) || []).length;
            return numUpper;
        };
        replygcxlicon(`✨🤖 Total Features of *${botname}* is 🛠️ *${xeonfeature()}* 🚀`);
    }
    
  }
}

module.exports = { commands, handler };
