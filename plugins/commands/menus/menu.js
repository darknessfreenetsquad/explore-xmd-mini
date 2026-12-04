// Generated from plugins/explore-command-handler.js; keep command logic here.

const commandRegistry = require('../../command-registry');
const { buildInteractiveButtons, buildInteractiveMenuText } = require('../../menus/interactive-menu');

const commands = ["menu","help","alive"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
                const timestampe = speed()
                const latensie = speed() - timestampe
                const a = db.users[sender]
                const me = m.sender
    			const xmenu_oh = `
    ╭─「 ${global.botname} · ${global.botversion} 」
    ┃  ✦ 𝙍𝙀𝘿 𝙎𝙄𝙂𝙉𝘼𝙇 · 𝙎𝙔𝙎𝙏𝙀𝙈 𝙊𝙉𝙇𝙄𝙉𝙀
    ┃  👋 𝙃𝙚𝙡𝙡𝙤: ${m.pushName || 'Guest'}
    ┃  ⚡ 𝙎𝙥𝙚𝙚𝙙: ${latensie.toFixed(4)} ms
    ┃  ⏱️ 𝙐𝙥𝙩𝙞𝙢𝙚: ${runtime(process.uptime())}
    ╰━━━━━━━━━━━━━━━━━━╯
    
    ╭─「 📥 𝘿𝙊𝙒𝙉𝙇𝙊𝘼𝘿 𝙕𝙊𝙉𝙀 」
    ┃  ⌬ ─· ${prefix}ytmp3
    ┃  ⌬ ─· ${prefix}ytmp4
    ┃  ⌬ ─· ${prefix}tiktok
    ┃  ⌬ ─· ${prefix}instagram
    ┃  ⌬ ─· ${prefix}megaupinfo <URL>
    ╰━━━━━━━━━━━━━━━━━━╯
    
    ╭─「 🎧 𝙈𝙐𝙎𝙄𝘾 𝙐𝙉𝙄𝙑𝙀𝙍𝙎𝙀 」
    ┃  ⌬ ─· ${prefix}play
    ┃  ⌬ ─· ${prefix}song
    ┃  ⌬ ─· ${prefix}lyricsapi <song>
    ╰━━━━━━━━━━━━━━━━━━╯
    
    ╭─「 🤖 𝘼𝙄 𝙄𝙉𝙏𝙀𝙇𝙇𝙄𝙂𝙀𝙉𝘾𝙀 」
    ┃  ⌬ ─· ${prefix}epai <prompt>
    ┃  ⌬ ─· ${prefix}ai <prompt>
    ┃  ⌬ ─· ${prefix}gpt <prompt>
    ╰━━━━━━━━━━━━━━━━━━╯
    
    ╭─「 🔎 𝙎𝙀𝘼𝙍𝘾𝙃 𝙀𝙉𝙂𝙄𝙉𝙀 」
    ┃  ⌬ ─· ${prefix}epytsearch <query>
    ┃  ⌬ ─· ${prefix}githubinfo <username>
    ┃  ⌬ ─· ${prefix}define <word>
    ╰━━━━━━━━━━━━━━━━━━╯
    
    ╭─「 🖼️ 𝙄𝙈𝘼𝙂𝙀 𝙇𝘼𝘽 」
    ┃  ⌬ ─· ${prefix}sticker
    ┃  ⌬ ─· ${prefix}remini
    ┃  ⌬ ─· ${prefix}lexica
    ╰━━━━━━━━━━━━━━━━━━╯
    
    ╭─「 👥 𝙂𝙍𝙊𝙐𝙋 𝘾𝙊𝙉𝙏𝙍𝙊𝙇 」
    ┃  ⌬ ─· ${prefix}group
    ┃  ⌬ ─· ${prefix}tagall
    ┃  ⌬ ─· ${prefix}antilink
    ╰━━━━━━━━━━━━━━━━━━╯
    
    ╭─「 🛠️ 𝙎𝙔𝙎𝙏𝙀𝙈 𝙏𝙊𝙊𝙇𝙎 」
    ┃  ⌬ ─· ${prefix}eliteapimenu
    ┃  ⌬ ─· ${prefix}nsfwcheck <text>
    ┃  ⌬ ─· ${prefix}textcheck <text>
    ┃  ⌬ ─· ${prefix}sticker
    ┃  ⌬ ─· ${prefix}readmore <left>|<right>
    ╰━━━━━━━━━━━━━━━━━━╯
    
    ╭─「 👑 𝙊𝙒𝙉𝙀𝙍 𝘾𝙊𝙉𝙎𝙊𝙇𝙀 」
    ┃  ⌬ ─· ${prefix}owner
    ╰━━━━━━━━━━━━━━━━━━╯
    
    ${global.footer}`
    if (typemenu === 'v1') {
      XliconBotInc.sendMessage(m.chat, {
          image: fs.readFileSync('./XliconMedia/theme/XliconPic.jpg'),
          caption: xmenu_oh
      }, {
          quoted: m
      })
    } else if (typemenu === 'v2' || typemenu === 'buttons') {
      await XliconBotInc.sendButtonMsg(
        m.chat,
        buildInteractiveMenuText(global.botname, global.botversion, m.pushName || 'Guest', latensie.toFixed(4), runtime(process.uptime()), global.footer),
        global.footer,
        global.botname,
        { type: 'image', data: fs.readFileSync('./XliconMedia/theme/XliconPic.jpg') },
        buildInteractiveButtons(prefix, commandRegistry),
        m,
        { contextInfo: { forwardedNewsletterMessageInfo: { newsletterJid: global.newsletterJid, serverMessageId: null, newsletterName: ownername } } }
      );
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
	                  newsletterJid: global.newsletterJid,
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
