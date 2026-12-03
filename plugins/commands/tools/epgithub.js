// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["epgithub","githubinfo"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon(`Usage: ${prefix + command} <GitHub username>`);
      try {
        const result = await eliteGithubUser(text);
        const user = result.result || {};
        return replygcxlicon(`GitHub profile\n\nUsername: ${user.username || text}\nName: ${user.fullName || 'Unknown'}\nFollowers: ${user.followers || 'Unknown'}\nFollowing: ${user.following || 'Unknown'}\nRepositories: ${user.repositories || user.repos || 'Unknown'}\nProfile: ${user.profile || user.url || `https://github.com/${text.replace(/^@/, '')}`}\n\nProvider: EliteProTech`);
      } catch (error) {
        console.error('[EliteProTech GitHub] ', error.message);
        return replygcxlicon('GitHub lookup is temporarily unavailable or the username was not found.');
      }
    }
    
  }
}

module.exports = { commands, handler };
