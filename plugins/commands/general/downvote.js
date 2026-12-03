// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["downvote"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!m.isGroup) return XliconStickGroup()
      if (!(m.chat in vote)) return replygcxlicon(`_*no voting in this group!*_\n\n*${prefix}vote* - to start voting`)
      isVote = vote[m.chat][1].concat(vote[m.chat][2])
      wasVote = isVote.includes(m.sender)
      if (wasVote) return replygcxlicon('You have Voted')
      vote[m.chat][2].push(m.sender)
      menvote = vote[m.chat][1].concat(vote[m.chat][2])
      teks_vote = `* VOTE *
    
    *Reason:* ${vote[m.chat][0]}
    
    ┌〔 UPVOTE 〕
    │ 
    ├ Total: ${vote[m.chat][1].length}
    ${vote[m.chat][1].map((v, i) => `├ ${i + 1}. @${v.split`@`[0]}`).join('\n')}
    │ 
    └────
    
    ┌〔 DOWNVOTE 〕
    │ 
    ├ Total: ${vote[m.chat][2].length}
    ${vote[m.chat][2].map((v, i) => `├ ${i + 1}. @${v.split`@`[0]}`).join('\n')}
    │ 
    └────
    
    Please Type Below
    *${prefix}upvote* - to upvote
    *${prefix}downvote* -  to downvote
    *${prefix}deletevote* - to delete vote`
      XliconBotInc.sendMessage(m.chat, {text: teks_vote, mentions: menvote}, {quoted:m})
    }
      
  }
}

module.exports = { commands, handler };
