// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["apk"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            if (!text) return replygcxlicon(`*[❗] Please provide the APK Name you want to download.*`);
            await XliconStickWait();
          
            try {
              // Fetch APK data from the new API
              let apiUrl = `https://bk9.fun/download/apk?id=${encodeURIComponent(text)}`;
              let response = await fetch(apiUrl);
              let data = await response.json();
          
              if (data.status !== true) {
                return replygcxlicon(`*[❗] No results found for the APK Name you provided.*`);
              }
          
              let apkData = data.BK9;
          
              // Ensure size is a valid string before parsing it
              let sizeMB = 0;
              if (apkData.size && typeof apkData.size === 'string') {
                sizeMB = parseFloat(apkData.size.replace(' MB', ''));
              }
          
              if (sizeMB > 200) {
                return await XliconBotInc.sendMessage(m.chat, { text: '*[⛔] The file is too large.*' }, { quoted: m });
              }
          
              // Send the APK file
              await XliconBotInc.sendMessage(
                m.chat,
                {
                  document: { url: apkData.dllink },
                  mimetype: 'application/vnd.android.package-archive',
                  fileName: apkData.name + '.apk',
                  caption: `✨ *APK Details* ✨\n\n📱 *App Name:* ${apkData.name}\n🔄 *Last Updated:* ${apkData.lastup}\n📦 *Package Name:* ${apkData.package}\n\n🔥 *Get the latest version now! 🔥`
                },
                { quoted: m }
              );
            } catch (error) {
              console.error(error);
              return replygcxlicon(`*[❗] An error occurred. Please try again later.*`);
            }
          }
          
  }
}

module.exports = { commands, handler };
