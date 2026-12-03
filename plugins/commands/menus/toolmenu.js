// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["toolmenu"];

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
    ╭─┴❍「 🛠️ TOOL MENU 」❍
    │${setv} ${prefix}obfuscate 🅕
    │${setv} ${prefix}styletext 🅕
    │${setv} ${prefix}fliptext 🅕
    │${setv} ${prefix}tts 🅕
    │${setv} ${prefix}say 🅕
    │${setv} ${prefix}togif 🅕
    │${setv} ${prefix}toqr 🅕
    │${setv} ${prefix}bass 🅕
    │${setv} ${prefix}blown 🅕
    │${setv} ${prefix}deep 🅕
    │${setv} ${prefix}earrape 🅕
    │${setv} ${prefix}fast 🅕
    │${setv} ${prefix}fat 🅕
    │${setv} ${prefix}nightcore 🅕
    │${setv} ${prefix}reverse 🅕
    │${setv} ${prefix}robot 🅕
    │${setv} ${prefix}slow 🅕
    │${setv} ${prefix}smooth 🅕
    │${setv} ${prefix}squirrel 🅕
    │${setv} ${prefix}tinyurl 🅕
    │${setv} ${prefix}tovn 🅕
    │${setv} ${prefix}toptv 🅕
    │${setv} ${prefix}toaudio 🅕
    │${setv} ${prefix}tomp3 🅕
    │${setv} ${prefix}tomp4🅕
    │${setv} ${prefix}toimg 🅕
    │${setv} ${prefix}toonce 🅕
    │${setv} ${prefix}toptv 🅕
    │${setv} ${prefix}sticker 🅕
    │${setv} ${prefix}smeme 🅕
    │${setv} ${prefix}smeta 🅕
    │${setv} ${prefix}take 🅟
    │${setv} ${prefix}emojimix 🅕
    │${setv} ${prefix}volaudio 🅕
    │${setv} ${prefix}volvideo 🅕
    │${setv} ${prefix}ebinary 🅕
    │${setv} ${prefix}dbinary 🅕
    │${setv} ${prefix}ssweb 🅕
    │${setv} ${prefix}quoted 🅕
    │${setv} ${prefix}translate 🅕
    │${setv} ${prefix}get 🅕
    │${setv} ${prefix}tourl 🅕
    │${setv} ${prefix}write 🅕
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
