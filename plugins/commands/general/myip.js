// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["myip","ipbot"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    if (!XliconTheCreator) return XliconStickOwner()
                    var http = require('http')
                    http.get({
                        'host': 'api.ipify.org',
                        'port': 80,
                        'path': '/'
                    }, function(resp) {
                        resp.on('data', function(ip) {
                            replygcxlicon("🔎 My public IP address is: " + ip);
                        })
                    })
                
  }
}

module.exports = { commands, handler };
