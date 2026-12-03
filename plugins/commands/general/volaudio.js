// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["volaudio"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    if (!args.join(" ")) return replygcxlicon(`Example: ${prefix + command} 10`)
    await XliconStickWait()                  
    media = await XliconBotInc.downloadAndSaveMediaMessage(quoted, "volume")
    rname = getRandom('.mp3')
    exec(`ffmpeg -i ${media} -filter:a volume=${args[0]} ${rname}`, (err, stderr, stdout) => {
    fs.unlinkSync(media)
    if (err) return replygcxlicon('Error!')
    jadie = fs.readFileSync(rname)
    XliconBotInc.sendMessage(m.chat, {audio:jadie, mimetype: 'audio/mp4', ptt: true}, {quoted: m})
    fs.unlinkSync(rname)
    })
    }
    
  }
}

module.exports = { commands, handler };
