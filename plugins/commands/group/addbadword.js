// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["addbadword","addbd"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    if (!XliconTheCreator) return XliconStickOwner()
      if (args.length < 1) return replygcxlicon( `Send command ${prefix}addbadword [harsh word]. Example ${prefix}addbadword asshole`)
      bad.push(q)
      fs.writeFileSync('./src/badword.json', JSON.stringify(bad))
      replygcxlicon('Successfully Added Bad Word!')
    
  }
}

module.exports = { commands, handler };
