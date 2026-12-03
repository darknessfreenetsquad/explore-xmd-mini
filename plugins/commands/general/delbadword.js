// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["delbadword","deldb"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    if (!XliconTheCreator) return XliconStickOwner()
      if (args.length < 1) return replygcxlicon( `Send commands ${prefix}addbadword [bad word]. Example ${prefix}addbadword asshole`)                 
      bad.splice(q)
      fs.writeFileSync('./src/badword.json', JSON.stringify(bad))
      replygcxlicon('Successfully Deleted Bad Word!')
    
  }
}

module.exports = { commands, handler };
