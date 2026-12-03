// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["delowner"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    if (!XliconTheCreator) return XliconStickOwner();
          if (!args[0]) return replygcxlicon(`❌ Use ${prefix + command} number\nExample: ${prefix + command} 916909137213`);
          
          ya = q.split("|")[0].replace(/[^0-9]/g, '');
          unp = owner.indexOf(ya);
          owner.splice(unp, 1);
          fs.writeFileSync('./src/owner.json', JSON.stringify(owner));
          
          replygcxlicon(`⚠️ The number ${ya} has been deleted from the owner list by the owner!!!`);
          
  }
}

module.exports = { commands, handler };
