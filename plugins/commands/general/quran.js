// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["quran"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
          try {
          // Extract the surah number or name from the command text.
          let surahInput = m.text.split(' ')[1]
          if (!surahInput) {
            throw new Error(`Please specify the surah number or name`)
          }
          let surahListRes = await fetch('https://quran-endpoint.vercel.app/quran')
          let surahList = await surahListRes.json()
          let surahData = surahList.data.find(surah => 
              surah.number === Number(surahInput) || 
              surah.asma.ar.short.toLowerCase() === surahInput.toLowerCase() || 
              surah.asma.en.short.toLowerCase() === surahInput.toLowerCase()
          )
          if (!surahData) {
            throw new Error(`Couldn't find surah with number or name "${surahInput}"`)
          }
          let res = await fetch(`https://quran-endpoint.vercel.app/quran/${surahData.number}`)
          if (!res.ok) {
            let error = await res.json();
            throw new Error(`API request failed with status ${res.status} and message ${error.message}`)
          }
      
          let json = await res.json()
      
          // Translate tafsir from Bahasa Indonesia to Urdu
          let translatedTafsirUrdu = await translate(json.data.tafsir.id, { to: 'ur', autoCorrect: true })
      
          // Translate tafsir from Bahasa Indonesia to English
          let translatedTafsirEnglish = await translate(json.data.tafsir.id, { to: 'en', autoCorrect: true })
      
          let quranSurah = `
      🕌 *Quran: The Holy Book*\n
      📜 *Surah ${json.data.number}: ${json.data.asma.ar.long} (${json.data.asma.en.long})*\n
      Type: ${json.data.type.en}\n
      Number of verses: ${json.data.ayahCount}\n
      🔮 *Explanation (Urdu):*\n
      ${translatedTafsirUrdu.text}\n
      🔮 *Explanation (English):*\n
      ${translatedTafsirEnglish.text}`
      
          replygcxlicon(quranSurah)
      
          if (json.data.recitation.full) {
            XliconBotInc.sendMessage(m.chat, { audio: {url: json.data.recitation.full}, mimetype: 'audio/mp4', ptt: true, fileName: `recitation.mp3`, }, {quoted: m})
          }
        } catch (error) {
          replygcxlicon(`Error: ${error.message}`)
        }
        }
        
  }
}

module.exports = { commands, handler };
