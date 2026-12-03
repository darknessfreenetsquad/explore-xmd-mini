// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["setexif","setwm"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
                if (!XliconTheCreator) return XliconStickOwner()
                if (!text) return replygcxlicon(`Example : ${prefix + command} packname|author 💡`)
                global.packname = text.split("|")[0]
                global.author = text.split("|")[1]
                replygcxlicon(`Exif successfully changed to ✅\n\n• 📦 Packname : ${global.packname}\n• ✒️ Author : ${global.author}`)
            }
            
  }
}

module.exports = { commands, handler };
