// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["speedtest","speed"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        replygcxlicon('⚡ Testing Speed... ⚡');
        let cp = require('child_process');
        let { promisify } = require('util');
        let exec = promisify(cp.exec).bind(cp);
        let o;
        
        try {
            o = await exec('python3 speed.py');
        } catch (e) {
            o = e;
        } finally {
            let { stdout, stderr } = o;
            if (stdout.trim()) replygcxlicon(`🌟 Speed Test Results 🌟\n\n${stdout}`);
            if (stderr.trim()) replygcxlicon(`⚠️ Error:\n${stderr}`);
        }
    }
    
  }
}

module.exports = { commands, handler };
