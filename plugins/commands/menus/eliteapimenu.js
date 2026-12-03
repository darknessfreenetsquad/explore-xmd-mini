// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["eliteapimenu"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      const sections = [{
        title: 'EliteProTech commands',
        rows: [
          { title: 'AI chat', description: 'Ask the optional AI endpoint', rowId: `${prefix}epai` },
          { title: 'YouTube search', description: 'Search YouTube videos', rowId: `${prefix}epytsearch` },
          { title: 'Currency tools', description: 'Convert currencies or send "list"', rowId: `${prefix}epcurrency` },
          { title: 'Lyrics search', description: 'Search lyrics by song or artist', rowId: `${prefix}eplyrics` },
          { title: 'GitHub profile', description: 'Look up a GitHub username', rowId: `${prefix}epgithub` }
        ]
      }];
      return XliconBotInc.sendList(m.chat, sections, m, {
        header: `${global.botname} optional APIs`,
        body: `Choose a command. ${global.footer}`,
        title: 'EliteProTech commands'
      });
    }
    
  }
}

module.exports = { commands, handler };
