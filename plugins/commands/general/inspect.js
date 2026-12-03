// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["inspect"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
    				if (!text) return replygcxlicon('Enter Group Link!')
    				let code = q.match(/chat.whatsapp.com\/([\w\d]*)/g);
    				if (code === null) return replygcxlicon('No invite url detected.');
    				code = code[0].replace('chat.whatsapp.com/', '');
    				await XliconBotInc.groupGetInviteInfo(code).then(anu => {
    					let { id, subject, owner, subjectOwner, creation, desc, descId, participants, size, descOwner } = anu
    					console.log(anu);
    					let par = `*Gc Name* : ${subject}\n*ID* : ${id}\n${owner ? `*Creator* : @${owner.split('@')[0]}` : '*Creator* : -'}\n*Number of Members* : ${size}\n*Gc Created Date* : ${new Date(creation * 1000).toLocaleString()}\n*DescID* : ${descId ? descId : '-'}\n${subjectOwner ? `*GC Name Changed By* : @${subjectOwner.split('@')[0]}` : '*GC Name Changed By* : -'}\n${descOwner ? `*Desc changed by* : @${descOwner.split('@')[0]}` : '*Desc changed by* : -'}\n\n*Desc* : ${desc ? desc : '-'}\n`;
    					XliconBotInc.sendTextMentions(m.chat, par, m);
    				}).catch((res) => {
    					if (res.data == 406) return replygcxlicon('Group Not Found❗');
    					if (res.data == 410) return replygcxlicon('Group URL Has Been Reset❗');
    				});
    			}
    			
  }
}

module.exports = { commands, handler };
