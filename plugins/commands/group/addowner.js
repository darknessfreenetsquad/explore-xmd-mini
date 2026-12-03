// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["addowner"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    if (!XliconTheCreator) return XliconStickOwner();
          if (!args[0]) return replygcxlicon(`🔑 Use ${prefix + command} number\nExample: ${prefix + command} ${ownernumber}`);
          
          bnnd = q.split("|")[0].replace(/[^0-9]/g, '');
          let ceknye = await XliconBotInc.onWhatsApp(bnnd);
          
          if (ceknye.length == 0) return replygcxlicon(`⚠️ Enter a valid and registered number on WhatsApp!!!`);
          
          owner.push(bnnd);
          fs.writeFileSync('./src/owner.json', JSON.stringify(owner));
          
          replygcxlicon(`✅ Number ${bnnd} has become an owner!!!`);
          
  }
}

module.exports = { commands, handler };
