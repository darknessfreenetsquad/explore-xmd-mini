// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["owner"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    				let list = []
    for (let i of owner) {
    list.push({
    	    	displayName: await XliconBotInc.getName(i),
    	    	vcard: `BEGIN:VCARD\nVERSION:3.0\nN:${await XliconBotInc.getName(i)}\nFN:${await XliconBotInc.getName(i)}\nitem1.TEL;waid=${i}:${i}\nitem1.X-ABLabel:Click here to chat\nitem2.EMAIL;type=INTERNET:${ytname}\nitem2.X-ABLabel:YouTube\nitem3.URL:${socialm}\nitem3.X-ABLabel:GitHub\nitem4.ADR:;;${location};;;;\nitem4.X-ABLabel:Region\nEND:VCARD`
    	    })
    	}
                    XliconBotInc.sendMessage(m.chat, {
                        contacts: {
                            displayName: `${list.length} Contact`,
                            contacts: list
                        }, contextInfo: {
                                externalAdReply: {
                                    showAdAttribution: true,
                                    title: botname,
                                    body: global.footer,
                                    thumbnail: fs.readFileSync('./XliconMedia/theme/XliconPic.jpg'),
                                    sourceUrl: wagc,
                                    mediaType: 1,
                                    renderLargerThumbnail: true
                                }
                            }
                    }, {
                        quoted: m
                    })
                }
                
  }
}

module.exports = { commands, handler };
