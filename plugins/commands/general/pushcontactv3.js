// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["pushcontactv3"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!XliconTheCreator) return XliconStickOwner()
      if (!m.isGroup) return XliconStickGroup()
      if (!text) return replygcxlicon(
      `
      *Usage example :*
      
      ${prefix+command} pause|text
      
      ‼️Reply Image To Send Images to All Participants, For a pause, 1000 = 1 second
      `
      )
      try {
      let jedany = text.split("|")[0]
      let captny = text.split("|")[1]
      const halsss = await participants.filter(v => v.id.endsWith('.net')).map(v => v.id)
      for (let men of halsss) {
      if (/image/.test(mime)) {
      media = await XliconBotInc.downloadAndSaveMediaMessage(quoted)
      mem = await TelegraPh(media)
      await XliconBotInc.sendMessage(men, { image: { url: mem }, caption: captny }, { quoted: m })
      await sleep(jedany)
      } else {
      await XliconBotInc.sendMessage(men, { text: captny  }, { quoted: m })
      await sleep(jedany)
      }
      }
      replygcxlicon(`✅ Success!`);
      
      } catch {
        replygcxlicon(
      `
      *Usage example :*
      
      ${prefix+command} pause|text
      
      ‼️Reply Image To Send Images to All Participants, For a pause, 1000 = 1 second
      `
      )
      }
      }
      
  }
}

module.exports = { commands, handler };
