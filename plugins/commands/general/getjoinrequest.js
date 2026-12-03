// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["getjoinrequest"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        if (!m.isGroup) return XliconStickGroup()
        if (!m.isBotAdmin) return XliconStickBotAdmin()
      if (!m.isAdmin && !XliconTheCreator) return XliconStickAdmin()
        const response = await XliconBotInc.groupRequestParticipantsList(m.chat);
        if (!response || !response.length) {
          XliconBotInc.sendMessage(m.chat, {text: 'No pending join requests. ✅'}, {quoted:m});
          return;
        }
        let replyMessage = `${themeemoji} Join Request List:\n`;
        response.forEach((request, index) => {
          const { jid, request_method, request_time } = request;
          const formattedTime = new Date(parseInt(request_time) * 1000).toLocaleString();
          replyMessage += `\n*No.: ${index + 1} Request Details. 👇*`;
          replyMessage += `\n🧟‍♂️ *JID:* ${jid}`;
          replyMessage += `\n🧪 *Method:* ${request_method}`;
          replyMessage += `\n⏰ *Time:* ${formattedTime}\n`;
        });
      
        XliconBotInc.sendMessage(m.chat, {text: replyMessage}, {quoted:m});
      };
      
  }
}

module.exports = { commands, handler };
