// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["mediafire"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            if (!args[0]) return replygcxlicon(`🚫 *Enter the MediaFire link next to the command*`);
            if (!args[0].match(/mediafire/gi)) return replygcxlicon(`❌ *Link incorrect. Please provide a valid MediaFire link*`);
          
            await XliconStickWait();
          
            // Construct the API URL
            const apiUrl = `https://api.vreden.my.id/api/mediafiredl?url=${encodeURIComponent(args[0])}`;
          
            // Notify the user that the download is starting
            replygcxlicon(`⏳ *Downloading file, please wait...*`);
          
            try {
              // Fetch the API response
              const res = await fetch(apiUrl);
              const api_response = await res.json();
          
              // Check if the response is valid
              if (api_response.status === 200 && api_response.result.length > 0) {
                const { nama, mime, size, link } = api_response.result[0];
          
                // MIME types mapping for extensions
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
          
                // Get mimetype from file extension
                const mimetype = mimeTypes[mime] || "application/octet-stream";
          
                // Caption with file details
                const caption = `
                  ≡ *📂 MEDIAFIRE FILE DETAILS*
                  
                  ▢ *📄 Filename:* ${nama}
                  ▢ *📏 Size:* ${size}
                  ▢ *🗂️ Extension:* ${mime}
                `.trim();
          
                // Send the file
                await XliconBotInc.sendMessage(m.chat, {
                  document: { url: link },
                  fileName: nama,
                  mimetype: mimetype,
                }, { quoted: m });
          
                // Notify the user that the download is complete
                return replygcxlicon(`✅ *Download complete!* 🎉\n\n${caption}`);
              }
          
              // Handle invalid or empty response
              return replygcxlicon(`❌ *Failed to fetch the download link. Please try again later.*`);
          
            } catch (error) {
              console.error(`❌ Error during MediaFire download: ${error.message}`);
              return replygcxlicon(`⚠️ *Failed to download the file. Please try again later.*`);
            }
          }
          
  }
}

module.exports = { commands, handler };
