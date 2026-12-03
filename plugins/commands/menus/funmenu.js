// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["funmenu"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    let xmenu_oh = `
    ╭──❍「 🤖 GREETING 」❍
    │ ✨ Hi! 👋
    │ 🏷️ Name : ${m.pushName}
    │ 🎉 ${xliconytimewisher} 😄
    ╰─┬────❍ ${readmore}
    ╭─┴❍「 🅞 GUIDE 」❍
    │ *👑 For Owner* = 🅞
    │ *💸 For Free User* = 🅕
    │ *🌟 For Premium User* = 🅟
    ╰─┬────❍
    ╭─┴❍「 🎉 Fun 」❍
    │${setv} ${prefix}define 🅕
    │${setv} ${prefix}readmore 🅕
    │${setv} ${prefix}yomamajoke 🅕
    │${setv} ${prefix}fact 🅕
    │${setv} ${prefix}couple 🅕
    │${setv} ${prefix}soulmate 🅕
    │${setv} ${prefix}stupidcheck 🅕
    │${setv} ${prefix}handsomecheck 🅕
    │${setv} ${prefix}uncleancheck 🅕
    │${setv} ${prefix}hotcheck 🅕
    │${setv} ${prefix}smartcheck 🅕
    │${setv} ${prefix}greatcheck 🅕
    │${setv} ${prefix}evilcheck 🅕
    │${setv} ${prefix}dogcheck 🅕
    │${setv} ${prefix}coolcheck 🅕
    │${setv} ${prefix}waifucheck 🅕
    │${setv} ${prefix}awesomecheck 🅕
    │${setv} ${prefix}gaycheck 🅕
    │${setv} ${prefix}cutecheck 🅕
    │${setv} ${prefix}lesbiancheck 🅕
    │${setv} ${prefix}hornycheck 🅕
    │${setv} ${prefix}prettycheck 🅕
    │${setv} ${prefix}lovelycheck 🅕
    │${setv} ${prefix}uglycheck 🅕
    │${setv} ${prefix}pick 🅕
    │${setv} ${prefix}pickupline 🅕
    │${setv} ${prefix}quotes 🅕
    │${setv} ${prefix}can 🅕
    │${setv} ${prefix}is 🅕
    │${setv} ${prefix}when 🅕
    │${setv} ${prefix}where 🅕
    │${setv} ${prefix}what 🅕
    │${setv} ${prefix}how 🅕
    │${setv} ${prefix}rate 🅕
    │${setv} ${prefix}cry 🅕
    │${setv} ${prefix}kill 🅕
    │${setv} ${prefix}hug 🅕
    │${setv} ${prefix}pat 🅕
    │${setv} ${prefix}lick 🅕 
    │${setv} ${prefix}kiss 🅕
    │${setv} ${prefix}bite 🅕
    │${setv} ${prefix}yeet 🅕
    │${setv} ${prefix}bully 🅕
    │${setv} ${prefix}bonk 🅕
    │${setv} ${prefix}wink 🅕
    │${setv} ${prefix}poke 🅕
    │${setv} ${prefix}nom 🅕
    │${setv} ${prefix}slap 🅕
    │${setv} ${prefix}smile 🅕 
    │${setv} ${prefix}wave 🅕
    │${setv} ${prefix}awoo 🅕
    │${setv} ${prefix}blush 🅕
    │${setv} ${prefix}smug 🅕
    │${setv} ${prefix}glomp 🅕 
    │${setv} ${prefix}happy 🅕
    │${setv} ${prefix}dance 🅕
    │${setv} ${prefix}cringe 🅕
    │${setv} ${prefix}cuddle 🅕
    │${setv} ${prefix}highfive 🅕 
    │${setv} ${prefix}handhold 🅕
    │${setv} ${prefix}spank 🅕
    │${setv} ${prefix}tickle 🅕
    │${setv} ${prefix}feed 🅕
    │${setv} ${prefix}checkme 🅕
    │${setv} ${prefix}sound1 - sound161 🅕
    ╰──────❍`
    if (typemenu === 'v1') {
      XliconBotInc.sendMessage(m.chat, {
          image: fs.readFileSync('./XliconMedia/theme/XliconPic.jpg'),
          caption: xmenu_oh
      }, {
          quoted: m
      })
    } else if (typemenu === 'v2') {
      XliconBotInc.sendMessage(m.chat, {
          text: xmenu_oh,
          contextInfo: {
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
    } else if (typemenu === 'v3') {
      XliconBotInc.sendMessage(m.chat, {
          video: fs.readFileSync('./XliconMedia/theme/Xlicon-Video.mp4'),
          caption: xmenu_oh
      }, {
          quoted: m
      })
    } else if (typemenu === 'v4') {
      XliconBotInc.sendMessage(m.chat, {
          video: fs.readFileSync('./XliconMedia/theme/Xlicon-Video.mp4'),
          caption: xmenu_oh,
          gifPlayback: true
      }, {
          quoted: m
      })
    } else if (typemenu === 'v5') {
      XliconBotInc.relayMessage(m.chat, {
          requestPaymentMessage: {
              currencyCodeIso4217: 'USD',
              amount1000: '9999999900',
              requestFrom: m.sender,
              noteMessage: {
                  extendedTextMessage: {
                      text: xmenu_oh,
                      contextInfo: {
                          externalAdReply: {
                              showAdAttribution: true
                          }
                      }
                  }
              }
          }
      }, { quoted: m })
    } else if (typemenu === 'v6') {
      XliconBotInc.sendMessage(m.chat, {
          video: fs.readFileSync('./XliconMedia/theme/Xlicon-Video.mp4'),
          gifPlayback: true,
          caption: xmenu_oh,
          contextInfo: {
              externalAdReply: {
                  title: botname,
                  body: global.footer,
                  thumbnailUrl: 'https://i.ibb.co/yhgtCXh/68747470733a2f2f69696c692e696f2f64455433756b582e6d642e706e67.png',
                  sourceUrl: ``,
                  mediaType: 1,
                  renderLargerThumbnail: true
              }
          }
      }, {
          quoted: m
      })
    } else if (typemenu === 'v7') {
      XliconBotInc.sendMessage(m.chat, {
          video: fs.readFileSync('./XliconMedia/theme/Xlicon-Video.mp4'),
          caption: xmenu_oh,
          gifPlayback: true,
          contextInfo: {
              forwardingScore: 999,
              isForwarded: true,
              mentionedJid: [sender],
              forwardedNewsletterMessageInfo: {
                  newsletterName: ownername,
                  newsletterJid: "120363232303807350@newsletter",
              },
              externalAdReply: {
                  showAdAttribution: true,
                  title: ownername,
                  body: botname,
                  thumbnailUrl: "https://i.ibb.co/y0nLDSB/EXPLORE-MD-IMG.jpg",
                  sourceUrl: websitex,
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
}

module.exports = { commands, handler };
