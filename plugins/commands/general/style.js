// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["style","styletext"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    		if (!text) return replygcxlicon('Enter Query text!')
                    let anu = await styletext(text)
                    let teks = `Style Text From ${text}\n\n`
                    for (let i of anu) {
                        teks += `${themeemoji} *${i.name}* : ${i.result}\n\n`
                    }
                    replygcxlicon(teks)
    	    }
    	    
  }
}

module.exports = { commands, handler };
