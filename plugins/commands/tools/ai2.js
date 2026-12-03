// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["ai2","gpt2","openai2"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon(`Example: ${prefix + command} query`)
      const hasil = await chatGpt(text);
       return replygcxlicon(`❗ *Error:*⚠️`);
    }
    
  }
}

module.exports = { commands, handler };
