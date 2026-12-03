// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["jpm","post","pushcontactgc"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!XliconTheCreator) return XliconStickOwner()
      if (!m.isGroup) return XliconStickGroup()
      if (!text) return replygcxlicon(`*Incorrect Usage Please Use Like This*\n${prefix+command} text|pause\n\nReply Image To Send Images to All Groups\nFor a pause, 1000 = 1 second\n\nExample: ${prefix + command} hello|9000`)
      await replygcxlicon(`In progress...`)
      let getGroups = await XliconBotInc.groupFetchAllParticipating()
      let groups = Object.entries(getGroups).slice(0).map((entry) => entry[1])
      let anu = groups.map((v) => v.id)
      for (let xnxx of anu) {
      let metadat72 = await XliconBotInc.groupMetadata(xnxx)
      let participanh = await metadat72.participants
      if (/image/.test(mime)) {
      media = await XliconBotInc.downloadAndSaveMediaMessage(quoted)
      mem = await TelegraPh(media)
      await XliconBotInc.sendMessage(xnxx, { image: { url: mem }, caption: text.split('|')[0], mentions: participanh.map(a => a.id) })
      await sleep(text.split('|')[1])
      } else {
      await XliconBotInc.sendMessage(xnxx, { text: text.split('|')[0], mentions: participanh.map(a => a.id) })
      await sleep(text.split('|')[1])
      }}
      replygcxlicon(`✅ Success!`);
      
      }
      
  }
}

module.exports = { commands, handler };
