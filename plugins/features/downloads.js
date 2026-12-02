'use strict';
module.exports = {
  id: 'downloads',
  icon: '📥',
  title: 'DOWNLOAD ZONE',
  description: 'Download media from supported platforms.',
  items: [
    { title: 'YouTube audio', command: 'ytmp3', description: 'Download audio from a YouTube link' },
    { title: 'YouTube video', command: 'ytmp4', description: 'Download video from a YouTube link' },
    { title: 'TikTok', command: 'tiktok', description: 'Download TikTok media' },
    { title: 'Instagram', command: 'instagram', description: 'Download Instagram media' },
    { title: 'MegaUp info', command: 'megaupinfo', description: 'Read MegaUp file metadata' }
  ]
};
