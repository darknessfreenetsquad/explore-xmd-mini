// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["settings"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        if (XliconTheCreator) {
            // Show the current settings
            let settingsBot = Object.entries(db.settings[botNumber]).map(([key, value]) => {
                let qhk = (typeof value === 'boolean') ? (value ? '✅ On' : '❌ Off') : value;
                return `*${key.charAt(0).toUpperCase() + key.slice(1)}*: ${qhk}`;
            }).join('\n');
            
            replygcxlicon(`*Current Settings:*\n${settingsBot}`);  // Return settings list
    
            // Handle specific commands to toggle settings on/off
            if (text === 'anticall on') {
                db.settings[botNumber].anticall = true;
                replygcxlicon('✅ *Anticall Activated*');
            }
            else if (text === 'anticall off') {
                db.settings[botNumber].anticall = false;
                replygcxlicon('❌ *Anticall Deactivated*');
            }
            else if (text === 'autobio on') {
                db.settings[botNumber].autobio = true;
                replygcxlicon('✅ *Autobio Activated*');
            }
            else if (text === 'autobio off') {
                db.settings[botNumber].autobio = false;
                replygcxlicon('❌ *Autobio Deactivated*');
            }
            else if (text === 'autoread on') {
                db.settings[botNumber].autoread = true;
                replygcxlicon('✅ *Autoread Activated*');
            }
            else if (text === 'autoread off') {
                db.settings[botNumber].autoread = false;
                replygcxlicon('❌ *Autoread Deactivated*');
            }
            else if (text === 'autotype on') {
                db.settings[botNumber].autotyping = true;
                replygcxlicon('✅ *Autotype Activated*');
            }
            else if (text === 'autotype off') {
                db.settings[botNumber].autotyping = false;
                replygcxlicon('❌ *Autotype Deactivated*');
            }
            else if (text === 'antiswview on') {
                db.settings[botNumber].readsw = true;
                replygcxlicon('✅ *Read SW Activated*');
            }
            else if (text === 'antiswview off') {
                db.settings[botNumber].readsw = false;
                replygcxlicon('❌ *Read SW Deactivated*');
            }
        } else {
            replygcxlicon('⚠️ *You are not authorized to view or change settings.*');
        }
    }
    
  }
}

module.exports = { commands, handler };
