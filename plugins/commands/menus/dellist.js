// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["dellist"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    if (!XliconTheCreator) return XliconStickOwner()
    if (!m.isGroup) return XliconStickGroup()
    if (db_respon_list.length === 0) return replygcxlicon(`There is no message list in the database yet`)
    if (!q) return replygcxlicon(`Usage Example: ${prefix + command} *Item name*\n\n_Example_\n\n${prefix + command} listname`)
    if (!isAlreadyResponList(m.chat, q, db_respon_list)) return replygcxlicon(`Item list by Name *${q}* not in the database!`)
    delResponList(m.chat, q, db_respon_list)
    replygcxlicon(`Successfully delete list message with key *${q}*`)
    
  }
}

module.exports = { commands, handler };
