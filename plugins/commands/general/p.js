// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["p","ping","botstatus","statusbot"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        let timestamp = speed();
        let latensi = speed() - timestamp;
        neww = performance.now();
        oldd = performance.now();
    
        const respon = `
    ✨ *Bot Response Status* ✨\n
    📡 *Response Speed*: \n ${latensi.toFixed(4)} _seconds_
    🕒 *Ping*: \n ${oldd - neww} _milliseconds_
    ⏱ *Runtime*: \n ${runtime(process.uptime())}
    🗄 *RAM Usage*: \n ${formatp(os.totalmem() - os.freemem())} / ${formatp(os.totalmem())}
    \n🎉 *Keeping the bot in top shape!*
    `.trim();
    
        replygcxlicon(respon);
    }
    
  }
}

module.exports = { commands, handler };
