// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["setmenu"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
                        if (!XliconTheCreator) return XliconStickOwner()
                    
                        // Only v1-v7 have active rendering branches below.
                        if (/^v[1-7]$/.test(text)) {
                            typemenu = text;
                            return replygcxlicon(`Successfully set menu to: ${text} ✅`);
                        } else {
                            // If the input is not valid, show the available menu options
                            return replygcxlicon(`
                                Please select a menu option by specifying 'v' followed by the choice 📋.
                    
                                Available menu options:
                                - v7: FAKE THUMBNAIL + DOCUMENT 🖼️ + 📄
                                - v6: FAKE PAYMENT 💳
                                - v5: CALL SCHEDULE 📞📅
                                - v4: GIF THUMBNAIL 🎞️
                                - v3: VIDEO THUMBNAIL 🎥🖼️
                                - v2: CHANNEL + THUMBNAIL 📺 + 🖼️
                                - v1: IMAGE THUMBNAIL 🖼️
                    
                                Example: ${prefix + command} v1
                            `);
                        }
                        
                    }
  }
}

module.exports = { commands, handler };
