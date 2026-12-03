// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["bcgc","bcgroup"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
                      if (!XliconTheCreator) return XliconStickOwner()
                      if (!text) return replygcxlicon(`Text mana?\n\nExample : ${prefix + command} Besok Libur `)
                      let getGroups = await XliconBotInc.groupFetchAllParticipating()
                      let groups = Object.entries(getGroups).slice(0).map(entry => entry[1])
                      let anu = groups.map(v => v.id)
                      replygcxlicon(`Sending Broadcast To ${anu.length} Group Chat, End Time ${anu.length * 1.5} seconds`)
                      for (let i of anu) {
                          await sleep(1500)
                          let a = `${ownername}'s Broadcast\n\n` + '```' + `Message: ${text}\n\n` + '```'
                          XliconBotInc.sendMessage(i, {
                              text: a,
                              contextInfo: {
                                  externalAdReply: {
                                      showAdAttribution: true,
                                      title: botname,
                                      body: `Sent in ${i.length} Group`,
                                      thumbnailUrl: 'https://i.ibb.co/yhgtCXh/68747470733a2f2f69696c692e696f2f64455433756b582e6d642e706e67.png',
                                      sourceUrl: wagc,
                                      mediaType: 1,
                                      renderLargerThumbnail: true
                                  }
                              }
                          })
                      }
                      replygcxlicon(`Successful in sending Broadcast To ${anu.length} Group`)
                  }
                  
  }
}

module.exports = { commands, handler };
