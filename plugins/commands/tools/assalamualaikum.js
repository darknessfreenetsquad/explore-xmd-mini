// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["assalamualaikum"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
          const imageUrl = 'https://i.ibb.co/8NksWfT/ISLAM-IMAGE.png'; // Replace with the actual image URL
          await XliconBotInc.sendMessage(m.chat, {
            image: { url: imageUrl },
            caption: "Waalaikumsalam Wa Rehmatullahi Wa Barakatuhu"
          });
        }
        
  }
}

module.exports = { commands, handler };
