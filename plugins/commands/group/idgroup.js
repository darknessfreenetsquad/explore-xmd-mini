// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["idgroup","idgc","groupid"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
          if (!XliconTheCreator) return XliconStickOwner();
          try {
              let getGroups = await XliconBotInc.groupFetchAllParticipating();
              let groups = Object.entries(getGroups).slice(0).map((entry) => entry[1]);
              let anu = groups.map((v) => v.id);
              let teks = `💬 *GROUP LIST BELOW* 🌟\n\n📝 Total Groups: *${anu.length}* Groups\n\n`;
      
              for (let x of anu) {
                  try {
                      let metadata2 = await XliconBotInc.groupMetadata(x);
                      teks += `🌍 *Group Name*: ${metadata2.subject}\n🆔 *Group ID*: ${metadata2.id}\n👥 *Members*: ${metadata2.participants.length}\n\n────────────────────────\n\n`;
                  } catch (err) {
                      teks += `❌ Error fetching metadata for group ID: ${x}\n`;
                  }
              }
      
              replygcxlicon(teks + `⚡ To use, please type command: ${prefix}pushcontact idgroup|teks\n\nBefore using, please first copy the group ID above. 👇`);
          } catch (err) {
              replygcxlicon("⚠️ There was an error while fetching the group list. Please try again later.");
          }
      }
      
  }
}

module.exports = { commands, handler };
