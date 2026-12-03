// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["mega"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            try {
              if (!text) return replygcxlicon(`${prefix + command} https://mega.nz/file/ovJTHaQZ#yAbkrvQgykcH_NDKQ8eIc0zvsN7jonBbHZ_HTQL6lZ8`);
              const { File } = require('megajs');
              const file = File.fromURL(text);
              await file.loadAttributes();
              if (file.size >= 300000000) return replygcxlicon('Error: File size is too large (Maximum Size: 300MB)');
          
              const downloadingMessage = `🌩️ *Downloading file... Please wait.*`;
              replygcxlicon(downloadingMessage);
          
              const caption = `🎉 *_Download Complete!_* 🎉\n\n📂 *File Name:* ${file.name}\n📊 *Size:* ${formatBytes(file.size)}\n\n✅ *Enjoy your download!* ✅`;
    
          
              const data = await file.downloadBuffer();
              const fileExtension = path.extname(file.name).toLowerCase();
              const mimeTypes = {
                ".mp4": "video/mp4",
                ".pdf": "application/pdf",
                ".zip": "application/zip",
                ".rar": "application/x-rar-compressed",
                ".7z": "application/x-7z-compressed",
                ".jpg": "image/jpeg",
                ".jpeg": "image/jpeg",
                ".png": "image/png",
              };
              let mimetype = mimeTypes[fileExtension] || "application/octet-stream";
          
              await XliconBotInc.sendMessage(m.chat, { document: data, mimetype: mimetype, fileName: file.name, caption: caption }, { quoted: m });
            } catch (error) {
              return replygcxlicon(`Error: ${error.message}`);
            }
          }
          
  }
}

module.exports = { commands, handler };
