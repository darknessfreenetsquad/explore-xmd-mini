// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["randomphotomenu"];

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
    ╭─┴❍「 📋 LIST MENU 」❍
    │${setv} ${prefix}aesthetic 🅕
    │${setv} ${prefix}coffee 🅕
    │${setv} ${prefix}wikimedia 🅕
    │${setv} ${prefix}wallpaper 🅕
    │${setv} ${prefix}art 🅕
    │${setv} ${prefix}bts 🅕
    │${setv} ${prefix}dogwoof 🅕
    │${setv} ${prefix}catmeow 🅕
    │${setv} ${prefix}lizardpic 🅕
    │${setv} ${prefix}goosebird 🅕
    │${setv} ${prefix}8ballpool 🅕
    │${setv} ${prefix}cosplay 🅕
    │${setv} ${prefix}hacker 🅕
    │${setv} ${prefix}cyber 🅕
    │${setv} ${prefix}gamewallpaper 🅕
    │${setv} ${prefix}islamic 🅕
    │${setv} ${prefix}jennie 🅕
    │${setv} ${prefix}jiso 🅕
    │${setv} ${prefix}satanic 🅕
    │${setv} ${prefix}justina 🅕
    │${setv} ${prefix}cartoon 🅕
    │${setv} ${prefix}pentol 🅕
    │${setv} ${prefix}cat 🅕
    │${setv} ${prefix}kpop 🅕
    │${setv} ${prefix}exo 🅕
    │${setv} ${prefix}lisa 🅕
    │${setv} ${prefix}space 🅕
    │${setv} ${prefix}car 🅕
    │${setv} ${prefix}technology 🅕
    │${setv} ${prefix}bike 🅕
    │${setv} ${prefix}shortquote 🅕
    │${setv} ${prefix}antiwork 🅕
    │${setv} ${prefix}hacking 🅕
    │${setv} ${prefix}boneka 🅕
    │${setv} ${prefix}rose 🅕
    │${setv} ${prefix}ryujin 🅕
    │${setv} ${prefix}ulzzangboy 🅕
    │${setv} ${prefix}ulzzanggirl 🅕
    │${setv} ${prefix}wallml 🅕
    │${setv} ${prefix}wallphone 🅕
    │${setv} ${prefix}mountain 🅕
    │${setv} ${prefix}goose 🅕
    │${setv} ${prefix}profilepic 🅕
    │${setv} ${prefix}couplepp 🅕
    │${setv} ${prefix}programming 🅕
    │${setv} ${prefix}pubg 🅕
    │${setv} ${prefix}blackpink 🅕
    │${setv} ${prefix}randomboy 🅕  
    │${setv} ${prefix}randomgirl 🅕
    │${setv} ${prefix}hijab 🅕  
    │${setv} ${prefix}chinese 🅕
    │${setv} ${prefix}indo 🅕
    │${setv} ${prefix}japanese 🅕
    │${setv} ${prefix}korean 🅕
    │${setv} ${prefix}malay 🅕
    │${setv} ${prefix}thai 🅕
    │${setv} ${prefix}vietnamese 🅕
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
