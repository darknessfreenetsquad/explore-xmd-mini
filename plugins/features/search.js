'use strict';
module.exports = {
  id: 'search',
  icon: '🔎',
  title: 'SEARCH ENGINE',
  description: 'Search YouTube, GitHub and definitions.',
  items: [
    { title: 'YouTube search', command: 'epytsearch', description: 'Search YouTube videos' },
    { title: 'GitHub profile', command: 'epgithub', description: 'Look up a GitHub username' },
    { title: 'Define a word', command: 'define', description: 'Look up a word definition' }
  ]
};
