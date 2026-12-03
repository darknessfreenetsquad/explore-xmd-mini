// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["repo","repository"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      try {
        const [, username, repoName] = botscript.match(/github\.com\/([^/]+)\/([^/]+)/)
        const response = await axios.get(`https://api.github.com/repos/${username}/${repoName}`)
        if (response.status === 200) {
          const repoData = response.data
          const formattedInfo = `
    ✨ *Repository Name:* _${repoData.name}_
    📄 *Description:* _${repoData.description || 'No description provided.'}_
    👤 *Owner:* _${repoData.owner.login}_
    ⭐ *Stars:* _${repoData.stargazers_count}_
    🍴 *Forks:* _${repoData.forks_count}_
    🔗 *URL:* ${repoData.html_url}
          `.trim()
          await XliconBotInc.relayMessage(m.chat, {
            requestPaymentMessage: {
              currencyCodeIso4217: 'USD',
              amount1000: 69000,
              requestFrom: m.sender,
              noteMessage: {
                extendedTextMessage: {
                  text: formattedInfo,
                  contextInfo: {
                    externalAdReply: {
                      showAdAttribution: true
                    }
                  }
                }
              }
            }
          }, { quoted: m })
        } else {
          await replygcxlicon(`Unable to fetch repository information`)
        }
      } catch (error) {
        console.error(error)
        await replygcxlicon(`Repository currently not available`)
      }
    }
    
  }
}

module.exports = { commands, handler };
