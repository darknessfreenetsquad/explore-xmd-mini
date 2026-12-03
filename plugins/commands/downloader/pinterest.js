// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["pinterest","pin"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) {
        return replygcxlicon(`❗ *Example:* ${prefix + command} goku or goku,5`);
      }
    
      const [query, count] = text.split(',');
      const imageCount = count ? Math.min(parseInt(count), 20) : 1; // Limit to 20 images
    
      XliconStickWait();
    
      try {
        // Fetch Pinterest images based on the query
        const searchApiUrl = `https://btch.us.kg/pinterest?query=${encodeURIComponent(query)}`;
        const searchResponse = await axios.get(searchApiUrl);
    
        if (searchResponse.data.result && searchResponse.data.result.length > 0) {
          const imageUrls = searchResponse.data.result.slice(0, imageCount); // Get requested number of images
    
          // Loop through the image URLs and send them
          for (let i = 0; i < imageUrls.length; i++) {
            const imageUrl = imageUrls[i];
    
            // Check if the image URL is valid by sending a HEAD request
            try {
              const headResponse = await axios.head(imageUrl);
    
              // If the URL is valid, send the image
              if (headResponse.status === 200) {
                await XliconBotInc.sendMessage(m.chat, {
                  image: { url: imageUrl },
                  caption: `🎉 *Image ${i + 1} from your Pinterest query: ${query}*`
                }, { quoted: m });
              } else {
                console.log(`⚠️ Invalid URL: ${imageUrl}`);
              }
            } catch (err) {
              console.log(`⚠️ Failed to access URL: ${imageUrl}`);
            }
          }
        } else {
          return replygcxlicon("⚠️ *No images found for the provided query.*");
        }
      } catch (error) {
        console.error(error);
        return replygcxlicon("❌ *An error occurred while fetching data from Pinterest.*");
      }
    }
    
  }
}

module.exports = { commands, handler };
