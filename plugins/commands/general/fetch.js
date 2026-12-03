// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["fetch","get"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    				if (!text.startsWith('http')) return replygcxlicon(`No Query?\n\nExample : ${prefix + command} https://google.com`)
    				try {
    					const res = await axios.get(isUrl(text) ? isUrl(text)[0] : text)
    					if (!/json|html|plain/.test(res.headers['content-type'])) {
    						await replygcxlicon(text)
    					} else {
    						replygcxlicon(util.format(res.data))
    					}
    				} catch (e) {
    					replygcxlicon(util.format(e))
    				}
    			}
    			
  }
}

module.exports = { commands, handler };
