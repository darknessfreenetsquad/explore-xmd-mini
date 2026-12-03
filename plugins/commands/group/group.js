// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["group","grup"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    				if (!m.isGroup) return XliconStickGroup()
    				if (!m.isAdmin) return XliconStickAdmin()
    				if (!m.isBotAdmin) return XliconStickBotAdmin()
    				if (text === 'close') {
    					await XliconBotInc.groupSettingUpdate(m.chat, 'announcement').then((res) => replygcxlicon(`*Successfully Closing The Group*`))
    				} else if (text === 'open') {
    					await XliconBotInc.groupSettingUpdate(m.chat, 'not_announcement').then((res) => replygcxlicon(`*Successfully Opening The Group*`))
    				} else {
    					let button = [{
    						name: 'single_select',
    						buttonParamsJson: {
    							title: 'SELECT',
    							sections: [{
    								title: 'Group Mode',
    								rows: [
    										{ title: 'Open Group', description: 'Open Group', id: `${prefix}grup open` },
    										{ title: 'Close Group', description: 'Close Group', id: `${prefix}grup close` },
    								]
    							}]
    						}
    					}]
    					await XliconBotInc.sendButtonMsg(m.chat, 'Group Mode', xliconytimewisher, 'Please choose', null, button, m);
    				}
    			}
    			
  }
}

module.exports = { commands, handler };
