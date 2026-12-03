// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["niyatnamaz"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
          if (!q) return replygcxlicon(`Usage Example:\nniyatnamaz Subuh`);
        
          // Array containing the prayer intentions
          const niyatnamaz = [
            {
              solat: "subuh",
              latin: "Ushalli fardhosh shubhi rok'ataini mustaqbilal qiblati adaa-an lillaahi ta'aala",
              arabic: "اُصَلِّى فَرْضَ الصُّبْحِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ اَدَاءً ِللهِ تَعَالَى",
              translation_en: "I intend to perform the Fardh of Subuh (Fajr) with two raka'ats facing the Qibla for the sake of Allah Ta'ala",
            },
            {
              solat: "maghrib",
              latin: "Ushalli fardhol maghribi tsalaata raka'aatim mustaqbilal qiblati adaa-an lillaahi ta'aala",
              arabic: "اُصَلِّى فَرْضَ الْمَغْرِبِ ثَلاَثَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ اَدَاءً ِللهِ تَعَالَى",
              translation_en: "I intend to perform the Fardh of Maghrib with three raka'ats facing the Qibla for the sake of Allah Ta'ala",
            },
            {
              solat: "dzuhur",
              latin: "Ushalli fardhodl dhuhri arba'a raka'aatim mustaqbilal qiblati adaa-an lillaahi ta'aala",
              arabic: "اُصَلِّى فَرْضَ الظُّهْرِاَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ اَدَاءً ِللهِ تَعَالَى",
              translation_en: "I intend to perform the Fardh of Dzuhur (Dhuhr) with four raka'ats facing the Qibla for the sake of Allah Ta'ala",
            },
            {
              solat: "isha",
              latin: "Ushalli fardhol 'isyaa-i arba'a raka'aatim mustaqbilal qiblati adaa-an lillaahi ta'aala",
              arabic: "صَلِّى فَرْضَ الْعِشَاءِ اَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ اَدَاءً ِللهِ تَعَالَى",
              translation_en: "I intend to perform the Fardh of Isha with four raka'ats facing the Qibla for the sake of Allah Ta'ala",
            },
            {
              solat: "ashar",
              latin: "Ushalli fardhol 'ashri arba'a raka'aatim mustaqbilal qiblati adaa-an lillaahi ta'aala",
              arabic: "صَلِّى فَرْضَ الْعَصْرِاَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ اَدَاءً ِللهِ تَعَالَى",
              translation_en: "I intend to perform the Fardh of Ashar (Asr) with four raka'ats facing the Qibla for the sake of Allah Ta'ala",
            }
          ];
        
          // Convert user input to lowercase for matching
          let text = q.toLowerCase() || '';
          let data = niyatnamaz.find(v => v.solat === text);
        
          // If the requested prayer is not found
          if (!data) {
            return replygcxlicon(`Command ${text} Not Found\n\nList of 5 Daily Prayers:\n• Subuh\n• Maghrib\n• Dzuhur\n• Isha\n• Ashar`);
          }
        
          // Format the response
          const responseText = `
        _*Intention for the ${text.charAt(0).toUpperCase() + text.slice(1)} Prayer*_
        
        *Arabic:* ${data.arabic}
        
        *Latin:* ${data.latin}
        
        *Translation:* ${data.translation_en}`.trim();
        
          // URL for the image (replace with your preferred image URL)
          const imageUrl = 'https://i.ibb.co/8NksWfT/ISLAM-IMAGE.png'; // Update as needed
        
          // Send the response with the image and caption using replygcxlicon
          await replygcxlicon(responseText);
          
          // Send the image separately as the last reply
          await XliconBotInc.sendMessage(m.chat, {
            image: { url: imageUrl }, // Image URL
            caption: 'Here is the image related to your prayer intention.' // A simple caption for the image
          });
        }
        
  }
}

module.exports = { commands, handler };
