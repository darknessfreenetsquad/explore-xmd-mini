// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["img","image","picture"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon(`*• Example:* ${prefix + command} luffy one piece,10`);
    await XliconStickWait()
      try {
          // Split the input text to get the search term and the amount
          let [searchTerm, amount] = text.split(',').map(item => item.trim());
          // Default to 1 if no amount is provided
          amount = amount ? parseInt(amount) : 1;
    
          // Limit the maximum number of images to 30
          if (amount > 30) {
              amount = 30;
              replygcxlicon('⚠️ *Maximum limit is 30 images.* Sending 30 images.');
          } else if (amount <= 0 || isNaN(amount)) {
              return replygcxlicon('❌ *Invalid number of images.* Please enter a number between 1 and 30.');
          }
    
          // List of new API URLs for fetching images
          const apiUrls = [
              'https://aemt.uk.to/googleimage?query=',
              'https://meitang.xyz/googleimage?query=',
              'https://btch.us.kg/googleimage?query=',
              'https://api.tioo.eu.org/googleimage?query=',
              'https://api.tioprm.eu.org/googleimage?query='
          ];
    
          // Select a random API URL
          const randomApiUrl = apiUrls[Math.floor(Math.random() * apiUrls.length)];
    
          // Fetch the image URLs from the selected API
          let response = await fetch(randomApiUrl + encodeURIComponent(searchTerm));
    
          // Check if the response is okay
          if (!response.ok) {
              return replygcxlicon('❌ *Failed to fetch the images.* Please try again.');
          }
    
          // Parse the response JSON
          let data = await response.json();
          if (!data.result || data.result.length === 0) {
              return replygcxlicon('❌ *No images found for the given query.*');
          }
    
          // Select a random set of images from the fetched URLs
          let imageUrls = [];
          for (let i = 0; i < amount; i++) {
              let randomImageUrl = data.result[Math.floor(Math.random() * data.result.length)];
              imageUrls.push(randomImageUrl);
          }
    
          // Send each selected image with a caption
          for (let imageUrl of imageUrls) {
              try {
                  let imgResponse = await fetch(imageUrl);
                  if (imgResponse.status === 403) {
                      console.warn(`⚠️ *403 Forbidden* for URL: ${imageUrl}. Skipping.`);
                      continue; // Skip to the next image URL
                  }
    
                  await XliconBotInc.sendMessage(m.chat, {
                      image: { url: imageUrl },
                      caption: `🖼️ *Image Result* 🎨\n\n✨ _Here is the result of: ${searchTerm}_ 🔍`
                  }, { quoted: m });
              } catch (error) {
                  console.error(`❌ Error sending image ${imageUrl}:`, error);
                  continue; // Continue to the next image in case of an error
              }
          }
    
      } catch (e) {
          console.error('⚠️ Error fetching the images:', e);
          return replygcxlicon("❗ *Error fetching the images.* Please try again.");
      }
    }
    
  }
}

module.exports = { commands, handler };
