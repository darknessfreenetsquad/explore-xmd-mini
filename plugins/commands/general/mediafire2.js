// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["mediafire2"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            if (!args[0]) return replygcxlicon(`🚫 *Please provide a MediaFire link next to the command!*`);
            if (!args[0].match(/mediafire/gi)) return replygcxlicon(`❌ *Invalid link! Please provide a valid MediaFire link.*`);
          
            await XliconStickWait();
          
            // Construct the API URL
            const apiUrl = `https://bk9.fun/download/mediafire?url=${encodeURIComponent(args[0])}`;
          
            try {
              // Notify the user that the process is starting
              replygcxlicon(`⏳ *Fetching file details, please wait...*`);
          
              // Fetch the API response
              const res = await fetch(apiUrl);
              const api_response = await res.json();
          
              // Check if the response is valid and contains the link
              if (api_response.status && api_response.BK9 && api_response.BK9.link) {
                const { link, name, mime, size, uploaded } = api_response.BK9;
          
                // Mime types mapping
                const mimeTypes = {
                  "mp4": "video/mp4",
                  "pdf": "application/pdf",
                  "zip": "application/zip",
                  "rar": "application/x-rar-compressed",
                  "7z": "application/x-7z-compressed",
                  "jpg": "image/jpeg",
                  "jpeg": "image/jpeg",
                  "png": "image/png",
                };
          
                // Get mimetype from file extension, defaulting to "application/octet-stream"
                const mimetype = mimeTypes[mime] || "application/octet-stream";
          
                const caption = `
                  📂 *📥 MEDIAFIRE FILE DETAILS*
                  
                  📄 *Filename:* ${name || "Unknown"}
                  📏 *Size:* ${size || "Unknown"}
                  🗂️ *Extension:* ${mime || "Unknown"}
                  📅 *Uploaded On:* ${uploaded || "Unknown"}
                `.trim();
          
                // Send the file
                await XliconBotInc.sendMessage(m.chat, {
                  document: { url: link },
                  fileName: name || "file",
                  mimetype: mimetype,
                }, { quoted: m });
          
                // Notify the user that the download is complete
                return replygcxlicon(`✅ *Download Complete!* 🎉\n\n${caption}`);
              }
          
              // Handle cases where the response does not contain the expected data
              return replygcxlicon(`❌ *Failed to fetch the download link. Please check the link or try again later.*`);
          
            } catch (error) {
              console.error('⚠️ Error fetching MediaFire data:', error.message);
              return replygcxlicon(`⚠️ *An error occurred while processing your request. Please try again later.*`);
            }
          }
          
  }
}

module.exports = { commands, handler };
