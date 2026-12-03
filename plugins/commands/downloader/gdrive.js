// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["gdrive"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
              if (!args[0]) return replygcxlicon(`❌ *Please provide a Google Drive link!*`);
            
              await XliconStickWait();
            
              try {
                // Fetch Google Drive file details using the new API
                const apiUrl = `https://api.siputzx.my.id/api/d/gdrive?url=${encodeURIComponent(args[0])}`;
                let res = await fetch(apiUrl);
                let apiResponse = await res.json();
            
                if (apiResponse.status !== true || !apiResponse.data) {
                  return replygcxlicon('❌ *Failed to fetch data from Google Drive link.* Please check the URL and try again.');
                }
            
                // Extract file details from the API response
                const { name: fileName, download: downloadUrl, link } = apiResponse.data;
                const fileSize = "Unknown"; // You can update this if your API provides file size
            
                // Determine the MIME type and file type based on the file extension
                let fileExtension = fileName.split('.').pop().toLowerCase();
                let mimeTypes = {
                  'mp4': 'video/mp4',
                  'pdf': 'application/pdf',
                  'zip': 'application/zip',
                  'rar': 'application/x-rar-compressed',
                  '7z': 'application/x-7z-compressed',
                  'jpg': 'image/jpeg',
                  'jpeg': 'image/jpeg',
                  'png': 'image/png',
                  'gif': 'image/gif',
                  'doc': 'application/msword',
                  'docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                  'txt': 'text/plain',
                };
                let mimetypeDetected = mimeTypes[fileExtension] || 'application/octet-stream';
            
                // Send file based on MIME type
                if (mimetypeDetected.includes('image')) {
                  // Send as an image
                  await XliconBotInc.sendMessage(m.chat, {
                    image: { url: downloadUrl },
                    caption: `🖼 *Image Name:* ${fileName}\n🗂 *Size:* ${fileSize}\n📥 *Download Link:* ${downloadUrl}`,
                    mimetype: mimetypeDetected,
                  });
                } else if (mimetypeDetected.includes('video')) {
                  // Send as a video
                  await XliconBotInc.sendMessage(m.chat, {
                    video: { url: downloadUrl },
                    caption: `🎬 *Video Name:* ${fileName}\n🗂 *Size:* ${fileSize}\n📥 *Download Link:* ${downloadUrl}`,
                    mimetype: mimetypeDetected,
                  });
                } else if (mimetypeDetected.includes('application')) {
                  // Send as a document (for file types like PDF, DOC, etc.)
                  await XliconBotInc.sendMessage(m.chat, {
                    document: { url: downloadUrl },
                    fileName: fileName,
                    mimetype: mimetypeDetected,
                    caption: `📄 *File Name:* ${fileName}\n🗂 *Size:* ${fileSize}\n📥 *Download Link:* ${downloadUrl}`,
                  });
                } else {
                  // Default for other file types (this could be further customized)
                  await XliconBotInc.sendMessage(m.chat, {
                    document: { url: downloadUrl },
                    fileName: fileName,
                    mimetype: mimetypeDetected,
                    caption: `📂 *File Name:* ${fileName}\n🗂 *Size:* ${fileSize}\n📥 *Download Link:* ${downloadUrl}`,
                  });
                }
              } catch (error) {
                console.error('Error fetching Google Drive data:', error.message);
                return replygcxlicon('❌ *An error occurred while processing the link. Please check the URL and try again.*');
              }
            }
            
  }
}

module.exports = { commands, handler };
