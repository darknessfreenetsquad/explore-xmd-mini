'use strict';
module.exports = {
  id: 'system',
  icon: '🛠️',
  title: 'SYSTEM TOOLS',
  description: 'Utilities, moderation and bot information.',
  items: [
    { title: 'API tools', command: 'eliteapimenu', description: 'Open optional API tools' },
    { title: 'Text moderation', command: 'nsfwcheck', description: 'Check text for explicit or profane content' },
    { title: 'Read more', command: 'readmore', description: 'Create a read-more message' },
    { title: 'Runtime', command: 'runtime', description: 'Show bot uptime' }
  ]
};
