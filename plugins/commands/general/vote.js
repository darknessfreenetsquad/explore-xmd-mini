// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["vote"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!m.isGroup) return XliconStickGroup()
      if (m.chat in vote) return replygcxlicon(`_There are still votes in this chat!_\n\n*${prefix}deletevote* - to delete votes`)
      if (!text) return replygcxlicon(`Enter Reason for Vote, Example: *${prefix + command} Handsome Owner*`)
      replygcxlicon(`Voting starts!\n\n*${prefix}upvote* - for upvote\n*${prefix}downvote* - for downvote\n*${prefix}checkvote* - to check the vote\n*${prefix}deletevote* - to delete vote`)
      vote[m.chat] = [q, [], []]
      await sleep(1000)
      upvote = vote[m.chat][1]
      devote = vote[m.chat][2]
      teks_vote = `* VOTE *
    
    *Reason:* ${vote[m.chat][0]}
    
    ┌〔 UPVOTE 〕
    │ 
    ├ Total: ${vote[m.chat][1].length}
    │
    │ 
    └────
    
    ┌〔 DOWNVOTE 〕
    │ 
    ├ Total: ${vote[m.chat][2].length}
    │
    │ 
    └────
    
    Please Type Below
    *${prefix}upvote* - to cast vote
    *${prefix}downvote* -  to downvote
    *${prefix}deletevote* - to delete vote`
      XliconBotInc.sendMessage(m.chat, {text: teks_vote}, {quoted:m})
    }
      
  }
}

module.exports = { commands, handler };
