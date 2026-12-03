// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["getbio"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
          try {
    let who
    if (m.isGroup) who = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted.sender
    else who = m.quoted.sender ? m.quoted.sender : m.sender
    let bio = await XliconBotInc.fetchStatus(who)
    replygcxlicon(bio.status)
    } catch {
    if (text) return replygcxlicon(`bio is private or you haven't replied to the person's message!`)
    else try {
    let who = m.quoted ? m.quoted.sender : m.sender
    let bio = await XliconBotInc.fetchStatus(who)
    replygcxlicon(bio.status)
    } catch {
    return replygcxlicon(`bio is private or you haven't replied to the person's message!`)
    }
    }
    }
    
  }
}

module.exports = { commands, handler };
