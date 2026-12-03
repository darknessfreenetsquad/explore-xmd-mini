// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["kisahnabi"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
          const prophets = [
              'adam', 'ayyub', 'daud', 'dzulkifli', 'harun', 'hud', 'ibrahim', 'idris', 
              'ilyas', 'ilyasa', 'isa', 'ishaq', 'ismail', 'luth', 'muhammad', 'musa', 
              'nuh', 'sholeh', 'sulaiman', 'syuaib', 'yahya', 'yaqub', 'yunus', 'yusuf', 'zakariya'
          ];
        
          // Ensure the text input is properly trimmed and lowercased
          const selectedProphet = text?.trim().toLowerCase();
        
          // Check if a text was provided
          if (!text) {
              const prophetList = prophets.map(prophet => `- ${prophet.charAt(0).toUpperCase() + prophet.slice(1)}`).join('\n');
              const message = `*Select a Prophet*\n\nPlease type the name of a prophet from the list below to read their story:\n\n${prophetList}`;
              await XliconBotInc.sendText(m.chat, message);
              return;
          }
        
          // Check if the selected prophet is valid
          if (!prophets.includes(selectedProphet)) {
              return XliconBotInc.sendText(
                  m.chat, "*Not Found*\n*📮 Tips:* Please select a valid prophet from the list."
              );
          }
        
          // Fetch and display the story and image of the selected prophet
          try {
              const response = await fetch(`https://raw.githubusercontent.com/ZeroChanBot/Api-Freee/a9da6483809a1fbf164cdf1dfbfc6a17f2814577/data/kisahNabi/${selectedProphet}.json`);
              const story = await response.json();
        
              // Static image URL for all prophets
              const imageUrl = 'https://i.ibb.co/8NksWfT/ISLAM-IMAGE.png'; // Replace with actual image URL for each prophet if needed
        
              // Format the story with relevant details
              const formattedStory = `_*👳 Prophet:*_ ${story.name}\n`
                                    + `_*📅 Date of Birth:*_ ${story.thn_kelahiran}\n`
                                    + `_*📍 Place of Birth:*_ ${story.tmp}\n`
                                    + `_*📊 Age:*_ ${story.usia}\n\n`
                                    + `*— — —  [ S T O R Y ] — — —*\n\n`
                                    + `${story.description}`;
        
              // Translate the story to English if possible
              const translation = await translate(formattedStory, { to: 'en' }).catch(() => null);
        
              // Send the message with the story and image
              if (translation?.text) {
                  await XliconBotInc.sendMessage(m.chat, {
                      image: { url: imageUrl }, // Static image URL
                      caption: translation.text // Translated story text
                  });
              } else {
                  await XliconBotInc.sendMessage(m.chat, {
                      image: { url: imageUrl }, // Static image URL
                      caption: formattedStory // Original story text
                  });
              }
          } catch (error) {
              await XliconBotInc.sendText(
                  m.chat, "*Not Found*\n*📮 Tips:* Please try selecting a prophet from the list."
              );
          }
        }
        
  }
}

module.exports = { commands, handler };
