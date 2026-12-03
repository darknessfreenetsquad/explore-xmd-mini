// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["namazchk"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
          // Poll options for prayer times
          const options = ['Fajr', 'Zuhr', 'Asr', 'Maghrib', 'Isha'];
        
          // Check if the user is authorized
          if (!XliconTheCreator) return XliconStickOwner();
        
          // Prepare the question and options for the poll
          const pollQuestion = 'Which prayer(s) did you offer?';
          try {
            // Send the poll with the prayer options
            await XliconBotInc.sendMessage(m.chat, {
              poll: {
                name: pollQuestion,
                values: options,
              }
            });
          } catch {
            replygcxlicon(
              `Error: Please make sure to provide at least 2 options for the poll.\nExample: ${prefix}poll Who is best admin?|Xlicon,Cheems,Doge...`
            );
          }
        }
        
  }
}

module.exports = { commands, handler };
