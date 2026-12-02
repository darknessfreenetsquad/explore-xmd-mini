'use strict';
module.exports = {
  id: 'groups',
  icon: '👥',
  title: 'GROUP CONTROL',
  description: 'Manage group tools and protection.',
  items: [
    { title: 'Group settings', command: 'group', description: 'Open group management options' },
    { title: 'Tag all', command: 'tagall', description: 'Mention group members' },
    { title: 'Anti-link', command: 'antilink', description: 'Configure link protection' }
  ]
};
