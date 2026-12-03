// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["checkvote"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    if (!m.isGroup) return XliconStickGroup()
    if (!(m.chat in vote)) return replygcxlicon(`_*no voting in this group!*_\n\n*${prefix}vote* - to start voting`)
    teks_vote = `* VOTE *
    
    *Reason:* ${vote[m.chat][0]}
    
    ┌〔 UPVOTE 〕
    │ 
    ├ Total: ${upvote.length}
    ${vote[m.chat][1].map((v, i) => `├ ${i + 1}. @${v.split`@`[0]}`).join('\n')}
    │ 
    └────
    
    ┌〔 DOWNVOTE 〕
    │ 
    ├ Total: ${devote.length}
    ${vote[m.chat][2].map((v, i) => `├ ${i + 1}. @${v.split`@`[0]}`).join('\n')}
    │ 
    └────
    
    *${prefix}deletevote* - to delete votes
    
    
    ©${XliconBotInc.user.id}
    `
    XliconBotInc.sendTextWithMentions(m.chat, teks_vote, m)
    
  }
}

module.exports = { commands, handler };
