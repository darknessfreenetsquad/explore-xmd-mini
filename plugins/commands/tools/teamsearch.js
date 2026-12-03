// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["teamsearch","playersearch","venuesearch"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text.trim()) return replygcxlicon(`Usage: ${prefix + command} <name>`);
      try {
        const result = command === 'teamsearch'
          ? await trashcore.teamSearch(text.trim(), 5)
          : command === 'playersearch'
            ? await trashcore.playerSearch(text.trim(), 5)
            : await trashcore.venueSearch(text.trim(), 5);
        const collection = command === 'teamsearch' ? result.teams : command === 'playersearch' ? result.players : result.venues;
        const lines = (collection || []).slice(0, 5).map((item, index) => {
          if (command === 'teamsearch') return `${index + 1}. ${item.name}\nLeague: ${item.league || 'Unknown'} | Country: ${item.country || 'Unknown'}\nStadium: ${item.stadium || 'Unknown'}`;
          if (command === 'playersearch') return `${index + 1}. ${item.name}\nTeam: ${item.team || 'Unknown'} | Position: ${item.position || 'Unknown'}\nNationality: ${item.nationality || 'Unknown'}`;
          return `${index + 1}. ${item.venue}\nCity: ${item.city || 'Unknown'} | Country: ${item.country || 'Unknown'}\nTeam: ${item.team || 'Unknown'}`;
        }).join('\n\n');
        return replygcxlicon(`🔎 ${command}\n\n${lines || 'No results returned.'}\n\nProvider: TRASHCORE API`);
      } catch (error) {
        console.error(`[TRASHCORE ${command}] `, error.message);
        return replygcxlicon(`${command} is temporarily unavailable.`);
      }
    }
    
  }
}

module.exports = { commands, handler };
