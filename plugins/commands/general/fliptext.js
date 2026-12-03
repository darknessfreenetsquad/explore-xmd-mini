// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["fliptext"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
                    if (args.length < 1) return replygcxlicon(`Example:\n${prefix}fliptext dgxlicon`)
                    quere = args.join(" ")
                    flipe = quere.split('').reverse().join('')
                    replygcxlicon(`\`\`\`「 FLIP TEXT 」\`\`\`\n*•> Normal :*\n${quere}\n*•> Flip :*\n${flipe}`)
                }
                
  }
}

module.exports = { commands, handler };
