// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["writeright"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    				if (!text) return replygcxlicon(`Send command *${prefix + command}* text`)
    				XliconStickWait()
    				const splitText = text.replace(/(\S+\s*){1,9}/g, '$&\n')
    				const fixHeight = splitText.split('\n').slice(0, 31).join('\n')
    				spawn('convert', [
    					'./src/write/images/book/beforeright.jpg',
    					'-font',
    					'./src/write/font/Indie-Flower.ttf',
    					'-size',
    					'960x1280',
    					'-pointsize',
    					'23',
    					'-interline-spacing',
    					'2',
    					'-annotate',
    					'+128+129',
    					fixHeight,
    					'./src/write/images/book/afterright.jpg'
    				])
    				.on('error', () => replygcxlicon(mess.error))
    				.on('exit', () => {
    					XliconBotInc.sendMessage(m.chat, { image: fs.readFileSync('./src/write/images/book/afterright.jpg'), caption: 'Here you go!' }, { quoted: m })
    				})
    			}
    			
  }
}

module.exports = { commands, handler };
