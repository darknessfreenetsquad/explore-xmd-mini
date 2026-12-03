// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["livescore"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      try {
        const result = await trashcore.liveScore();
        const live = (result.live || []).slice(0, 10).map((match) => `${match.home?.name || 'Home'} ${match.score?.home ?? 0} - ${match.score?.away ?? 0} ${match.away?.name || 'Away'} (${match.status || match.state || 'live'})`).join('\n');
        return replygcxlicon(`⚽ Live scores for ${result.date || 'today'}\n\n${live || 'No live matches right now.'}\n\nLive: ${result.counts?.live ?? 0} | Total: ${result.counts?.total ?? 0}\nProvider: TRASHCORE API`);
      } catch (error) {
        console.error('[TRASHCORE LiveScore] ', error.message);
        return replygcxlicon('Live scores are temporarily unavailable.');
      }
    }
    
  }
}

module.exports = { commands, handler };
