// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["writeleft"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    				if (!text) return replygcxlicon(`Send command *${prefix + command}* text`)
    				XliconStickWait()
    				const splitText = text.replace(/(\S+\s*){1,9}/g, '$&\n')
    				const fixHeight = splitText.split('\n').slice(0, 31).join('\n')
    				spawn('convert', [
    					'./src/write/images/book/beforeleft.jpg',
    					'-font',
    					'./src/write/font/Indie-Flower.ttf',
    					'-size',
    					'960x1280',
    					'-pointsize',
    					'23',
    					'-interline-spacing',
    					'2',
    					'-annotate',
    					'+140+153',
    					fixHeight,
    					'./src/write/images/book/afterleft.jpg'
    				])
    				.on('error', () => replygcxlicon(mess.error))
    				.on('exit', () => {
    					XliconBotInc.sendMessage(m.chat, { image: fs.readFileSync('./src/write/images/book/afterleft.jpg'), caption: 'Here you go!' }, { quoted: m })
    				})
    			}
    			
  }
}

module.exports = { commands, handler };
