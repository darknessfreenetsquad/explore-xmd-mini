// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["folioleft"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    				if (!text) return replygcxlicon(`Send command *${prefix + command}* text`)
    				XliconStickWait()
    				const splitText = text.replace(/(\S+\s*){1,9}/g, '$&\n')
    				const fixHeight = splitText.split('\n').slice(0, 38).join('\n')
    				spawn('convert', [
    					'./src/write/images/folio/beforeleft.jpg',
    					'-font',
    					'./src/write/font/Indie-Flower.ttf',
    					'-size',
    					'1720x1280',
    					'-pointsize',
    					'23',
    					'-interline-spacing',
    					'4',
    					'-annotate',
    					'+48+185',
    					fixHeight,
    					'./src/write/images/folio/afterleft.jpg'
    				])
    				.on('error', () => replygcxlicon(mess.error))
    				.on('exit', () => {
    					XliconBotInc.sendMessage(m.chat, { image: fs.readFileSync('./src/write/images/folio/afterleft.jpg'), caption: 'Here you go!' }, { quoted: m })
    				})
    			}
    			
  }
}

module.exports = { commands, handler };
