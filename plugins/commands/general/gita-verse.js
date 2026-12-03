// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["gita-verse","gita","bhagavatgita"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        try {
          // Extract the verse number from the command text.
          let verseNumber = m.text.split(' ')[1]
          if (!verseNumber || isNaN(verseNumber)) {
            verseNumber = Math.floor(Math.random() * 700) + 1
          }
          let res = await fetch(`https://gita-api.vercel.app/odi/verse/${verseNumber}`)
          if (!res.ok) {
            let error = await res.json()
            throw new Error(
              `API request failed with status ${res.status} and message ${error.detail[0].msg}`
            )
          }
          let json = await res.json()
          console.log('JSON response:', json)
          let gitaVerse = `
      🕉 *Bhagavad Gita: Sacred Teachings*\n
      📜 *Chapter ${json.chapter_no}: ${json.chapter_name}*\n
      Verse ${json.verse_no}:\n
      " ${json.verse} "\n
      *🔮 Translation:*\n
      ${json.translation}\n
      *🧘‍♂️ Spiritual Insight (Purport):*\n
      ${json.purport}`
          replygcxlicon(gitaVerse)
          if (json.audio_link) {
            XliconBotInc.sendMessage(m.chat, {audio: {url:json.audio_link}, mimetype: 'audio/mp4', ptt: true}, {quoted:m})
          }
        } catch (error) {
          console.error(error)
          // Handle the error appropriately
        }
      }
      
  }
}

module.exports = { commands, handler };
