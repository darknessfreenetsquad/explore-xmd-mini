// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["setautoblock"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    if (!XliconTheCreator) return XliconStickOwner();
          if (!text) return replygcxlicon(`Example : ${prefix + command} 92`);
          global.autoblocknumber = text;
          replygcxlicon(`Auto-Block number successfully changed to ${text}`);
          
  }
}

module.exports = { commands, handler };
