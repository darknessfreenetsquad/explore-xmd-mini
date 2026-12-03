// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["anime"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        // Get the anime name from the user's input
        let queryText = args.join(' ');
    
        // Check if queryText is provided
        if (!queryText) {
            return await XliconBotInc.sendText(m.chat, "⚠️ Please provide the name of the anime.");
        }
    
        // Check if the query includes '-tr' for translation
        const translateFlag = queryText.endsWith('-tr');
        if (translateFlag) {
            queryText = queryText.slice(0, -4).trim(); // Remove the '-tr' from the query
        }
    
        // Define the API URL with the user's query
        const apiUrl = `https://api.lolhuman.xyz/api/anime?apikey=${process.env.LOLHUMAN_API_KEY || ''}&query=${encodeURIComponent(queryText)}`;
    
        try {
            // Fetch data from the API
            const response = await fetch(apiUrl);
            const data = await response.json();
    
            if (data.status !== 200 || !data.result || data.result.length === 0) {
                return await XliconBotInc.sendText(m.chat, "❌ Failed to fetch anime details. Please check the query and try again.");
            }
    
            const anime = data.result;
    
            // Extract relevant data with safety checks
            const title = anime.title?.english || anime.title?.romaji || anime.title?.native || 'Unknown Title';
            const description = anime.description || 'No description available.';
            const genres = anime.genres?.join(', ') || 'Unknown';
            const status = anime.status || 'Unknown';
            const episodes = anime.episodes || 'Unknown';
            const duration = anime.duration || 'Unknown';
            const startDate = anime.startDate ? `${anime.startDate.year}-${anime.startDate.month}-${anime.startDate.day}` : 'N/A';
            const endDate = anime.endDate ? `${anime.endDate.year}-${anime.endDate.month}-${anime.endDate.day}` : 'N/A';
    
            // Delay function to throttle requests
            function delay(ms) {
                return new Promise(resolve => setTimeout(resolve, ms));
            }
    
            // Translate function with retry logic
            async function translateText(text, targetLang) {
                let retries = 5;
                while (retries > 0) {
                    try {
                        await delay(500); // Delay between requests
                        let result = await translate(text, { to: targetLang });
                        return result.text;
                    } catch (error) {
                        console.error('Translation error:', error);
                        if (error.message.includes('TooManyRequestsError')) {
                            await delay(10000); // Wait for 10 seconds before retrying
                        } else {
                            return text; // Return original text if translation fails
                        }
                        retries -= 1;
                    }
                }
                return text; // Return original text if all retries fail
            }
    
            // Translate description if needed
            let translatedDescription = description;
            if (translateFlag) {
                translatedDescription = await translateText(description, 'ur');
            }
    
            // Create the caption with translations and emojis
            const captionText = `*🌟 Title:* ${title}
    
    ✨ *Genres:* ${genres}
    ✨ *Status:* ${status}
    ✨ *Episodes:* ${episodes}
    ✨ *Duration:* ${duration} minutes per episode
    ✨ *Start Date:* ${startDate}
    ✨ *End Date:* ${endDate}
    
    📝 *Description:* ${translatedDescription}
    `.trim();
    
            // Use the anime cover image URL directly
            const imageUrl = anime.coverImage?.large || 'https://via.placeholder.com/500';
    
            // Send the message with the image URL and the caption
            await XliconBotInc.sendMessage(m.chat, {
                image: { url: imageUrl },
                caption: captionText,  // caption text with translated description (if applicable)
                mentions: [m.sender]   // Mention the sender
            });
    
        } catch (error) {
            console.error('API Fetch Error:', error);
            return await XliconBotInc.sendText(m.chat, "❌ An error occurred while fetching the anime details.");
        }
    }
    
  }
}

module.exports = { commands, handler };
