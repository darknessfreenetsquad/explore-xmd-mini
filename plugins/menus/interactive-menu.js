// Interactive menu definitions are intentionally command-registry validated in tests.
// Button IDs are complete bot commands so native-flow replies can be dispatched directly.
const CATEGORY_BUTTONS = [
  { title: '📥 Download Zone', command: 'downloadmenu', description: 'Download and media commands' },
  { title: '🎧 Music Universe', command: 'play', description: 'Search and play music' },
  { title: '🤖 AI Intelligence', command: 'aimenu', description: 'AI and assistant commands' },
  { title: '🔎 Search Engine', command: 'searchmenu', description: 'Search and lookup commands' },
  { title: '🎌 Anime Zone', command: 'animemenu', description: 'Anime search and information' },
  { title: '🖼️ Image Lab', command: 'stickermenu', description: 'Sticker and image commands' },
  { title: '👥 Group Control', command: 'group', description: 'Group administration commands' },
  { title: '🛠️ System Tools', command: 'toolmenu', description: 'Utility and system commands' },
  { title: '👑 Owner Console', command: 'owner', description: 'Owner-only commands' },
  { title: '📚 All Commands', command: 'allmenu', description: 'Complete command overview' }
];

const QUICK_BUTTONS = [
  { display_text: '⚡ Alive', command: 'alive' },
  { display_text: '🔄 Refresh', command: 'menu' },
  { display_text: '❔ Help', command: 'help' }
];

function buildInteractiveButtons(prefix, registry) {
  const all = [...QUICK_BUTTONS.map(button => ({
    name: 'quick_reply',
    buttonParamsJson: { display_text: button.display_text, id: `${prefix}${button.command}` }
  })), {
    name: 'single_select',
    buttonParamsJson: {
      title: '📂 Browse categories',
      sections: [{
        title: 'EXPLORE-MD commands',
        rows: CATEGORY_BUTTONS.map(button => ({
          title: button.title,
          description: button.description,
          id: `${prefix}${button.command}`
        }))
      }]
    }
  }];

  // Fail closed: a menu must never advertise an unregistered command.
  const commandIds = [
    ...QUICK_BUTTONS.map(button => button.command),
    ...CATEGORY_BUTTONS.map(button => button.command)
  ];
  const missing = commandIds.filter(command => typeof registry[command] !== 'function');
  if (missing.length) throw new Error(`Interactive menu has unregistered commands: ${missing.join(', ')}`);
  return all;
}

function buildInteractiveMenuText(botname, botversion, guest, speedText, uptime, footer) {
  return `╭─「 ${botname} · ${botversion} 」
┃ ✦ 𝙍𝙀𝘿 𝙎𝙄𝙂𝙉𝘼𝙇 · 𝙎𝙔𝙎𝙏𝙀𝙈 𝙊𝙉𝙇𝙄𝙉𝙀
┃ 👋 𝙃𝙚𝙡𝙡𝙤: ${guest}
┃ ⚡ 𝙎𝙥𝙚𝙚𝙙: ${speedText} ms
┃ ⏱️ 𝙐𝙥𝙩𝙞𝙢𝙚: ${uptime}
╰━━━━━━━━━━━━━━━━━━╯

Select a category below or use a quick action.

${footer}`;
}

module.exports = {
  CATEGORY_BUTTONS,
  QUICK_BUTTONS,
  buildInteractiveButtons,
  buildInteractiveMenuText
};
