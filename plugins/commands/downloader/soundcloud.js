// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["soundcloud"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            if (!text) return replygcxlicon(`*Where is the Song Name?*\n_Example:_\n${prefix}${command} Metamorphosis`);
            
            await XliconStickWait();
          
            try {
              // Construct the API URL
              const apiUrl = `https://btch.us.kg/soundcloud?url=${encodeURIComponent(text)}`;
          
              // Fetch the SoundCloud song details
              let api = await fetchJson(apiUrl);
          
              // Log the API response for debugging
              console.log('SoundCloud API Response:', api);
          
              if (!api || api.status !== true || !api.result) {
                console.error('API response is invalid or no results found:', api);
                await XliconBotInc.sendMessage(m.chat, '❌ No results found on SoundCloud. Please try again with a different query.', { quoted: m });
                return;
              }
          
              // Extract song details from the response
              const { title, url, author, imageURL } = api.result;
          
              // Prepare the response message with song information
              const songInfo = `*🎵 S O U N D C L O U D 🎵*\n\n` +
                               `• 🎵 *Title*: ${title}\n` +
                               `• 🎤 *Artist*: ${author.username}\n` +
                               `• 🔗 *Download Link*: [Click Here](${url})`;
          
              // Send the song info to the user
              await XliconBotInc.sendMessage(m.chat, { text: songInfo }, { quoted: m });
          
              // Check if the download URL exists and is valid
              if (!url || !url.startsWith('https://')) {
                console.error('Invalid download URL:', url);
                await XliconBotInc.sendMessage(m.chat, '❌ No valid download link found. Please try again.', { quoted: m });
                return;
              }
          
              // Log the download URL for debugging
              console.log('Download URL:', url);
          
              // Fetch the audio file
              const audioResponse = await fetch(url);
              if (!audioResponse.ok) {
                throw new Error(`Failed to fetch audio. Status: ${audioResponse.status}`);
              }
          
              const audioBuffer = await audioResponse.buffer();
              if (!audioBuffer || audioBuffer.length === 0) {
                await XliconBotInc.sendMessage(m.chat, '❌ Failed to fetch audio. The file might be empty or inaccessible.', { quoted: m });
                return;
              }
          
              // Send the SoundCloud song as an audio message with additional context (external ad reply)
              await XliconBotInc.sendMessage(m.chat, {
                audio: { buffer: audioBuffer },
                mimetype: 'audio/mpeg',
                contextInfo: {
                  externalAdReply: {
                    title: `🎵 - sᴏᴜɴᴅᴄʟᴏᴜᴅ -`,
                    body: title,
                    thumbnailUrl: imageURL, // Use the song's thumbnail image
                    sourceUrl: url, // URL to the download link
                    mediaType: 2,
                    showAdAttribution: true,
                    renderLargerThumbnail: true
                  }
                }
              }, { quoted: m });
          
            } catch (error) {
              console.error('Error fetching SoundCloud data:', error.message);
              await XliconBotInc.sendMessage(m.chat, { text: '❌ An error occurred while fetching the SoundCloud data. Please try again later.' }, { quoted: m });
            }
          }
          
  }
}

module.exports = { commands, handler };
