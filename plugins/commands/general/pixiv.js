// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["pixiv"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        if (!text) return replygcxlicon(`Example: ${prefix + command} furina,10`); // Example usage
        
        const [query, limit] = text.split(','); // Split the input by comma
        let numImages = parseInt(limit) || 5; // Default to 5 if no number is provided
        numImages = Math.min(numImages, 30); // Ensure the number does not exceed 30
    
        try {
            const res = await axios.get(`https://ironman.koyeb.app/ironman/search/pixiv?q=${encodeURIComponent(query)}`);
            if (!res.data || res.data.length === 0) return replygcxlicon('Not found!');
            
            const selectedImages = res.data.sort(() => 0.5 - Math.random()).slice(0, numImages); // Get the specified number of images
            for (const url of selectedImages) {
                await XliconBotInc.sendMessage(
                    m.chat,
                    { 
                        image: { url }, 
                        caption: `🖼️ *Pixiv Search Result for:* "${query}"` 
                    },
                    { quoted: m }
                );
            }
        } catch (e) {
            console.log(e.message);
            replygcxlicon('Not found!');
        }
    }
    
  }
}

module.exports = { commands, handler };
