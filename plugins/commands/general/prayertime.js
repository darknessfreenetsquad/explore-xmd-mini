// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["prayertime"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
          // Extract the city name from the command input
          let city = m.text.split(' ').slice(1).join(' ');
          if (!city) {
              return await replygcxlicon("Please provide a city name, e.g., `prayertime Lahore`.");
          }
        
          // Define the API URL with the city parameter using global variables
          const apiUrl = `${global.api}islamic/prayer-times?city=${encodeURIComponent(city)}&apikey=${global.id}`;
        
          try {
              // Fetch data from the API
              let response = await fetch(apiUrl);
              let data = await response.json();
        
              // Check if the request was successful
              if (data.status !== 200 || data.result.status_valid !== 1) {
                  return await replygcxlicon("Failed to fetch prayer times. Please check the city name and try again.");
              }
        
              // Assign emojis for each prayer time
              let fajrEmoji = '🌅';
              let dhuhrEmoji = '🌞';
              let asrEmoji = '🌤';
              let maghribEmoji = '🌇';
              let ishaEmoji = '🌙';
        
              // Extract relevant data
              let cityName = data.result.city;
              let method = data.result.prayer_method_name;
              let items = data.result.items[0];
              let fajr = fajrEmoji + ' Fajr: ' + items.fajr;
              let dhuhr = dhuhrEmoji + ' Dhuhr: ' + items.dhuhr;
              let asr = asrEmoji + ' Asr: ' + items.asr;
              let maghrib = maghribEmoji + ' Maghrib: ' + items.maghrib;
              let isha = ishaEmoji + ' Isha: ' + items.isha;
        
              // Create the message content
              let captionText = `
        *Prayer Times for ${cityName}:*
        
        ${fajr}
        ${dhuhr}
        ${asr}
        ${maghrib}
        ${isha}
        
        *Method:* ${method}
        `.trim();
        
            
              // Now send the image with the last reply
              const imageUrl = 'https://i.ibb.co/8NksWfT/ISLAM-IMAGE.png'; // Replace with the actual image URL
              await XliconBotInc.sendMessage(m.chat, {
                image: { url: imageUrl },
                caption: captionText // Directly use captionText here
              });
        
          } catch (error) {
              console.error('Error fetching prayer times:', error);
              return await replygcxlicon("An error occurred while fetching the prayer times.");
          }
        }
        
  }
}

module.exports = { commands, handler };
