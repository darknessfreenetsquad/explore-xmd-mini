// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["pushcontactv2"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!XliconTheCreator) return XliconStickOwner()
      if (!q) return replygcxlicon(`Incorrect Usage Please Use Command Like This\n${prefix+command} idgc|text`)
      try {
      const metadata2 = await XliconBotInc.groupMetadata(q.split("|")[0])
      const halss = metadata2.participants
      for (let mem of halss) {
      XliconBotInc.sendMessage(`${mem.id.split('@')[0]}` + "@s.whatsapp.net", { text: q.split("|")[1] })
      await sleep(5000)
      }
      replygcxlicon(`✅ Success!`);
      
      } catch {
        replygcxlicon(`Incorrect Usage Please Use Command Like This\n${prefix+command} idgc|text`)
        }
      }
      
  }
}

module.exports = { commands, handler };
