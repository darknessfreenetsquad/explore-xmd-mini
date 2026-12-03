// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["animequote"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      try {
        const res = await fetch('https://some-random-api.com/animu/quote');
        if (!res.ok) throw await res.text()
        const json = await res.json()
        const { sentence, character, anime } = json
        const message = `🌟Quote\n${sentence}\n\n🌟Character: \`\`\`${character}\`\`\`\n🌟Anime: \`\`\`${anime}\`\`\`\n`
        
        // Send the message using replygcxlicon
        return replygcxlicon(message)
      } catch (error) {
        console.error(error)
      }
     }
      
  }
}

module.exports = { commands, handler };
