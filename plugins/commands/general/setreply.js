// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["setreply"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
                if (!XliconTheCreator) return XliconStickOwner()
                if (!text) return replygcxlicon(`There are 4 reply options (v1, v2, v3, v4) 📬\nPlease select one.\nExample: ${prefix + command} v1 💭`)
            
                // Handle button responses
                if (text.startsWith('v')) {
                    typereply = text;  // Set the selected reply option
            
                    // Map button IDs to reply text
                    const buttonTextMap = {
                        [`${prefix + command} v1`]: "📝 QUOTED NORMALLY",
                        [`${prefix + command} v2`]: "🔗 LINK + FAKE THUMBNAIL",
                        [`${prefix + command} v3`]: "📎 LARGE LINK + THUMBNAIL",
                        [`${prefix + command} v4`]: "📡 CHANNEL + LINK THUMB"
                    };
            
                    // Check if the selected reply is valid
                    if (buttonTextMap[text]) {
                        return replygcxlicon(`You selected: ${buttonTextMap[text]} ✔️`);
                    } else {
                        return replygcxlicon("Invalid reply option selected. ❌");
                    }
                } else {
                    return replygcxlicon(`There are 4 reply options (v1, v2, v3, v4) 📬\nPlease select one.\nExample: ${prefix + command} v1 💭`);
                }
                
            }
  }
}

module.exports = { commands, handler };
