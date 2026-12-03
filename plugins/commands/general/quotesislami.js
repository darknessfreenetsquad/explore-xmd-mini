// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["quotesislami"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
          // Array of Islamic quotes
          const islami = [
            { id: "1", arabic: "مَنْ سَارَ عَلىَ الدَّرْبِ وَصَلَ", translation_en: "Whoever walks the path will reach (their goal)." },
            { id: "2", arabic: "مَنْ صَبَرَ ظَفِرَ", translation_en: "Whoever is patient will be successful." },
            { id: "3", arabic: "مَنْ جَدَّ وَجَـدَ", translation_en: "Whoever strives will achieve (success)." },
            { id: "4", arabic: "جَالِسْ أَهْلَ الصِّدْقِ وَالوَفَاءِ", translation_en: "Associate with those who are truthful and trustworthy." },
            { id: "5", arabic: "مَنْ قَلَّ صِدْقُهُ قَلَّ صَدِيْقُهُ", translation_en: "Whoever has little honesty will have few friends." },
            { id: "6", arabic: "مَوَدَّةُ الصَّدِيْقِ تَظْهَرُ وَقْتَ الضِّيْقِ", translation_en: "The affection of a friend shows in times of hardship." },
            { id: "7", arabic: "الصَّبْرُ يُعِيْنُ عَلَى كُلِّ عَمَلٍ", translation_en: "Patience helps with every task." },
            { id: "8", arabic: "وَمَا اللَّذَّةُ إِلاَّ بَعْدَ التَّعَبِ", translation_en: "There is no pleasure except after effort." },
            { id: "9", arabic: "جَرِّبْ وَلاَحِظْ تَكُنْ عَارِفًا", translation_en: "Try and observe, and you will gain knowledge." },
            { id: "10", arabic: "بَيْضَةُ اليَوْمِ خَيْرٌ مِنْ دَجَاجَةِ الغَدِ", translation_en: "Today's egg is better than tomorrow's chicken." },
            { id: "11", arabic: "أُطْلُبِ الْعِلْمَ مِنَ الْمَهْدِ إِلَى الَّلحْدِ", translation_en: "Seek knowledge from the cradle to the grave." },
            { id: "12", arabic: "الوَقْتُ أَثْمَنُ مِنَ الذَّهَبِ", translation_en: "Time is more valuable than gold." },
            { id: "13", arabic: "لاَ خَيْرَ فيِ لَذَّةٍ تَعْقِبُ نَدَماً", translation_en: "There is no good in pleasure that is followed by regret." },
            { id: "14", arabic: "أَخِي لَنْ تَنَالَ العِلْمَ إِلاَّ بِسِتَّةٍ سَأُنْبِيْكَ عَنْ تَفْصِيْلِهَا بِبَيَانٍ: ذَكَاءٌ وَحِرْصٌ وَاجْتِهَادٌ وَدِرْهَمٌ وَصُحْبَةُ أُسْتَاذٍ وَطُوْلُ زَمَانٍ", translation_en: "My brother, you will not attain knowledge except through six things: intelligence, eagerness, diligence, money, companionship with a teacher, and a long period of time." },
            { id: "15", arabic: "لاَ تَكُنْ رَطْباً فَتُعْصَرَ وَلاَ يَابِسًا فَتُكَسَّرَ", translation_en: "Do not be soft so that you are easily squeezed, nor hard so that you are easily broken." },
            { id: "16", arabic: "لِكُلِّ مَقَامٍ مَقَالٌ وَلِكُلِّ مَقَالٍ مَقَامٌ", translation_en: "Every place has its own speech, and every speech has its own place." },
            { id: "17", arabic: "خَيْرُ النَّاسِ أَحْسَنُهُمْ خُلُقاً وَأَنْفَعُهُمْ لِلنَّاسِ", translation_en: "The best of people are those who have the best manners and are the most beneficial to others." },
            { id: "18", arabic: "خَيْرُ جَلِيْسٍ في الزّمانِ كِتابُ", translation_en: "The best companion in any era is a book." },
            { id: "19", arabic: "مَنْ يَزْرَعْ يَحْصُدْ", translation_en: "Whoever plants will harvest." },
            { id: "20", arabic: "لَوْلاَ العِلْمُ لَكَانَ النَّاسُ كَالبَهَائِمِ", translation_en: "If not for knowledge, people would be like animals." },
            { id: "21", arabic: "سَلاَمَةُ الإِنْسَانِ فيِ حِفْظِ اللِّسَانِ", translation_en: "The safety of a person lies in the protection of their tongue (words)." },
            { id: "22", arabic: "الرِّفْقُ بِالضَّعِيْفِ مِنْ خُلُقِ الشَّرِيْفِ", translation_en: "Being gentle with the weak is a mark of noble character." },
            { id: "23", arabic: "وَعَامِلِ النَّاسَ بِمَا تُحِبُّ مِنْهُ دَائِماً", translation_en: "Treat people in a way that you would like to be treated." },
            { id: "24", arabic: "لَيْسَ الجَمَالُ بِأَثْوَابٍ تُزَيِّنُنُا إِنَّ الجَمَالَ جمَاَلُ العِلْمِ وَالأَدَبِ", translation_en: "Beauty is not in the clothes that adorn us, but in knowledge and manners." },
            { id: "25", arabic: "مَنْ أَعاَنَكَ عَلىَ الشَّرِّ ظَلَمَكَ", translation_en: "Whoever helps you in wrongdoing has wronged you." }
          ];
        
          // Select a random quote
          const randomIndex = Math.floor(Math.random() * islami.length);
          const randomQuote = islami[randomIndex];
          const { arabic, translation_en } = randomQuote;
        
          // Format the response text
          const responseText = `${arabic}\n\n${translation_en}`;
        
          // Now send the image with the last reply
          const imageUrl = 'https://i.ibb.co/8NksWfT/ISLAM-IMAGE.png'; // Replace with the actual image URL
          await XliconBotInc.sendMessage(m.chat, {
            image: { url: imageUrl },
            caption: responseText
          });
        }
        
  }
}

module.exports = { commands, handler };
