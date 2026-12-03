// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["threads"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            try {
              // URL of the Threads API endpoint
              const threadsApiUrl = `https://api.nexoracle.com/downloader/threads?apikey=${process.env.NEXORACLE_API_KEY || ''}&url=https://www.threads.net/t/Cujx6ryoYx6/?igshid=NTc4MTIwNjQ6YQ==`;
              
              // Fetching the data from the Threads API
              let res = await fetch(threadsApiUrl);
              let apiResponse = await res.json();
          
              // Check if the response is valid and contains the required data
              if (apiResponse.status === 200 && apiResponse.result) {
                const { username, profile, downloadLink } = apiResponse.result;
          
                // Ensure both profile and download link are available
                if (profile && downloadLink) {
                  // Check the file type of the downloadLink (image or video)
                  const fileExtension = downloadLink.split('.').pop().toLowerCase();
                  
                  // If the download link is a video or image, send the corresponding type
                  if (fileExtension === 'mp4' || fileExtension === 'mov') {
                    // If it's a video, send the video file
                    await XliconBotInc.sendMessage(m.chat, {
                      video: { url: downloadLink },
                      caption: `🎥 *Username:* ${username}\n📸 *Profile Image:* ${profile}`,
                    }, { quoted: m });
                  } else if (['jpg', 'jpeg', 'png', 'gif'].includes(fileExtension)) {
                    // If it's an image, send the image
                    await XliconBotInc.sendMessage(m.chat, {
                      image: { url: downloadLink },
                      caption: `📸 *Username:* ${username}\n📸 *Profile Image:* ${profile}`,
                    }, { quoted: m });
                  } else {
                    // Handle if the file format is unrecognized
                    return replygcxlicon('❌ *Unrecognized file format for the download link.*');
                  }
          
                } else {
                  return replygcxlicon('❌ *Missing profile or download link.*');
                }
                
              } else {
                return replygcxlicon('❌ *Failed to fetch thread content.*');
              }
          
            } catch (error) {
              console.error('Error fetching thread data:', error.message);
              return replygcxlicon('❌ *An error occurred while fetching thread content.*');
            }
          }
          
  }
}

module.exports = { commands, handler };
