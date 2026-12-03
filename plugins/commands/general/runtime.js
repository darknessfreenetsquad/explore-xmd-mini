// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["runtime"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        // Format the uptime string with emojis and decorations
        let lowq = `*⛩️ Bot Uptime ⛩️*\n\n` +
                   `🕰️ *The Bot Has Been Online For:*  \n` +
                   `💫 ${runtime(process.uptime())} \n\n` +
                   `🎉 *Let's keep the chat lively!* `;
    
        replygcxlicon(lowq);
    }
    
  }
}

module.exports = { commands, handler };
