// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["animemenu"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    let xmenu_oh = `
    ╭──❍「 🤖 *GREETING* 」❍
    │ ✨ *Hi!* 👋
    │ 🏷️ *Name :* ${m.pushName}
    │ 🎉 ${xliconytimewisher} 😄
    ╰─┬────❍ ${readmore}
    ╭─┴❍「 🅞 *GUIDE* 」❍
    │ *👑 For Owner* = 🅞
    │ *💸 For Free User* = 🅕
    │ *🌟 For Premium User* = 🅟
    ╰─┬────❍
    ╭─┴❍「 🌸 *Anime* 」❍
    │${setv} ${prefix}searchanime 🅕
    │${setv} ${prefix}animeinfo 🅕
    │${setv} ${prefix}animeid 🅕
    │${setv} ${prefix}animedl 🅕
    │${setv} ${prefix}mangainfo 🅕
    │${setv} ${prefix}searchchapter 🅕
    │${setv} ${prefix}mangachapter 🅕
    │${setv} ${prefix}mangachapter2 🅕
    │${setv} ${prefix}randommanga 🅕
    │${setv} ${prefix}amv 🅕
    │${setv} ${prefix}stickhandhold 🅕
    │${setv} ${prefix}stickshinobu 🅕
    │${setv} ${prefix}stickcuddle 🅕
    │${setv} ${prefix}stickhighfive 🅕
    │${setv} ${prefix}stickdance 🅕
    │${setv} ${prefix}stickcringe 🅕
    │${setv} ${prefix}stickhappy 🅕
    │${setv} ${prefix}stickglomp 🅕
    │${setv} ${prefix}sticksmug 🅕
    │${setv} ${prefix}stickblush 🅕
    │${setv} ${prefix}stickawoo 🅕
    │${setv} ${prefix}stickwave 🅕
    │${setv} ${prefix}sticksmile 🅕
    │${setv} ${prefix}stickslap 🅕
    │${setv} ${prefix}stickpoke 🅕
    │${setv} ${prefix}stickwink 🅕
    │${setv} ${prefix}stickbonk 🅕
    │${setv} ${prefix}stickbully 🅕
    │${setv} ${prefix}stickyeet 🅕
    │${setv} ${prefix}stickbike 🅕
    │${setv} ${prefix}stickkiss 🅕
    │${setv} ${prefix}sticklick 🅕
    │${setv} ${prefix}stickpat 🅕
    │${setv} ${prefix}stickhug 🅕
    │${setv} ${prefix}stickkill 🅕
    │${setv} ${prefix}stickcry 🅕
    │${setv} ${prefix}stickspank 🅕
    │${setv} ${prefix}sticktickle 🅕
    │${setv} ${prefix}traceanime 🅕
    │${setv} ${prefix}akira 🅕
    │${setv} ${prefix}akiyama 🅕
    │${setv} ${prefix}ana 🅕
    │${setv} ${prefix}asuna 🅕
    │${setv} ${prefix}ayuzawa 🅕
    │${setv} ${prefix}boruto 🅕
    │${setv} ${prefix}chiho 🅕
    │${setv} ${prefix}chitoge 🅕
    │${setv} ${prefix}cosplayloli 🅕
    │${setv} ${prefix}cosplaysagiri 🅕
    │${setv} ${prefix}deidara 🅕
    │${setv} ${prefix}doraemon 🅕
    │${setv} ${prefix}elaina 🅕
    │${setv} ${prefix}emilia 🅕
    │${setv} ${prefix}erza 🅕
    │${setv} ${prefix}gremory 🅕
    │${setv} ${prefix}hestia 🅕
    │${setv} ${prefix}husbu 🅕
    │${setv} ${prefix}inori 🅕
    │${setv} ${prefix}isuzu 🅕
    │${setv} ${prefix}itachi 🅕
    │${setv} ${prefix}itori 🅕
    │${setv} ${prefix}kaga 🅕
    │${setv} ${prefix}kagura 🅕
    │${setv} ${prefix}kakasih 🅕
    │${setv} ${prefix}kaori 🅕
    │${setv} ${prefix}keneki 🅕
    │${setv} ${prefix}kotori 🅕
    │${setv} ${prefix}kurumi 🅕
    │${setv} ${prefix}loli 🅕
    │${setv} ${prefix}loli2 🅕
    │${setv} ${prefix}madara 🅕
    │${setv} ${prefix}megumin 🅕
    │${setv} ${prefix}mikasa 🅕
    │${setv} ${prefix}mikey 🅕
    │${setv} ${prefix}miku 🅕
    │${setv} ${prefix}minato 🅕
    │${setv} ${prefix}naruto 🅕
    │${setv} ${prefix}neko 🅕
    │${setv} ${prefix}nekonime 🅕
    │${setv} ${prefix}nezuko 🅕
    │${setv} ${prefix}onepiece 🅕
    │${setv} ${prefix}pokemon 🅕
    │${setv} ${prefix}randomnime 🅕
    │${setv} ${prefix}randomnime2 🅕
    │${setv} ${prefix}rize 🅕
    │${setv} ${prefix}sagiri 🅕
    │${setv} ${prefix}sakura 🅕
    │${setv} ${prefix}sasuke 🅕
    │${setv} ${prefix}shina 🅕
    │${setv} ${prefix}shinka 🅕
    │${setv} ${prefix}shinomiya 🅕
    │${setv} ${prefix}shizuka 🅕
    │${setv} ${prefix}shota 🅕
    │${setv} ${prefix}tejina 🅕
    │${setv} ${prefix}toukachan 🅕
    │${setv} ${prefix}tsunade 🅕
    │${setv} ${prefix}waifu 🅕
    │${setv} ${prefix}waifu2 🅕
    │${setv} ${prefix}animewall 🅕
    │${setv} ${prefix}yotsuba 🅕
    │${setv} ${prefix}yuki 🅕
    │${setv} ${prefix}yulibocil 🅕
    │${setv} ${prefix}yumeko 🅕
    │${setv} ${prefix}8ball 🅕
    │${setv} ${prefix}animeawoo 🅕
    │${setv} ${prefix}animemegumin 🅕
    │${setv} ${prefix}animeshinobu 🅕
    │${setv} ${prefix}animehandhold 🅕
    │${setv} ${prefix}animehighfive 🅕
    │${setv} ${prefix}animecringe 🅕
    │${setv} ${prefix}animedance 🅕
    │${setv} ${prefix}animehappy 🅕
    │${setv} ${prefix}animeglomp 🅕
    │${setv} ${prefix}animeblush 🅕
    │${setv} ${prefix}animesmug 🅕
    │${setv} ${prefix}animewave 🅕
    │${setv} ${prefix}animesmille 🅕
    │${setv} ${prefix}animepoke 🅕
    │${setv} ${prefix}animewink 🅕
    │${setv} ${prefix}animebonk 🅕
    │${setv} ${prefix}animebully 🅕
    │${setv} ${prefix}animeyeet 🅕
    │${setv} ${prefix}animebite 🅕
    │${setv} ${prefix}animelick 🅕
    │${setv} ${prefix}animekill 🅕
    │${setv} ${prefix}animecry 🅕
    │${setv} ${prefix}animewlp 🅕
    │${setv} ${prefix}animekiss 🅕
    │${setv} ${prefix}animehug 🅕
    │${setv} ${prefix}animeneko 🅕
    │${setv} ${prefix}animepat 🅕
    │${setv} ${prefix}animeslap 🅕
    │${setv} ${prefix}animecuddle 🅕
    │${setv} ${prefix}animewaifu 🅕
    │${setv} ${prefix}animenom 🅕
    │${setv} ${prefix}animefoxgirl 🅕
    │${setv} ${prefix}animegecg 🅕
    │${setv} ${prefix}animetickle 🅕
    │${setv} ${prefix}animefeed 🅕
    │${setv} ${prefix}animeavatar 🅕
    │${setv} ${prefix}anime 🅕
    │${setv} ${prefix}avatar 🅕
    │${setv} ${prefix}shinobu 🅕
    │${setv} ${prefix}fox_girl 🅕
    │${setv} ${prefix}gecg 🅕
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
