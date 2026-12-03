// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["checkme"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      const args = text.split(" ");
      const bet = `${sender}`;
    
      const sifat = ['🤔 Fine','😡 Unfriendly','👎 Chapri','💔 Nibba/nibbi','😤 Annoying','💀 Dilapidated','😡 Angry person','😊 Polite','🙄 Burden','💯 Great','🤮 Cringe','🤥 Liar'];
      const hoby = ['🍳 Cooking','💃 Dancing','🎮 Playing','🎮 Gaming','🎨 Painting','🤝 Helping Others','🍿 Watching anime','📚 Reading','🚴‍♂️ Riding Bike','🎤 Singing','💬 Chatting','😂 Sharing Memes','✍️ Drawing','💸 Eating Parents Money','🎲 Playing Truth or Dare','🤫 Staying Alone'];
      const bukcin = [...Array(100).keys()].map(i => String(i + 1));
      const arp = bukcin.slice();
      const cakep = ['✅ Yes','❌ No','😖 Very Ugly','😍 Very Handsome'];
      const wetak = ['💖 Caring','💎 Generous','😡 Angry person','😔 Sorry','🤲 Submissive','😊 Fine','🙇‍♂️ Im sorry','🧡 Kind Hearted','😌 Patient','🥰 UwU','🔥 Top','🤗 Helpful'];
      const baikk = bukcin.slice();
      const bhuruk = bukcin.slice();
      const cerdhas = bukcin.slice();
      const berhani = bukcin.slice();
      const mengheikan = bukcin.slice();
    
      const sipat = sifat[Math.floor(Math.random() * sifat.length)];
      const biho = hoby[Math.floor(Math.random() * hoby.length)];
      const bhucin = bukcin[Math.floor(Math.random() * bukcin.length)];
      const senga = arp[Math.floor(Math.random() * arp.length)];
      const chakep = cakep[Math.floor(Math.random() * cakep.length)];
      const watak = wetak[Math.floor(Math.random() * wetak.length)];
      const baik = baikk[Math.floor(Math.random() * baikk.length)];
      const burug = bhuruk[Math.floor(Math.random() * bhuruk.length)];
      const cerdas = cerdhas[Math.floor(Math.random() * cerdhas.length)];
      const berani = berhani[Math.floor(Math.random() * berhani.length)];
      const takut = mengheikan[Math.floor(Math.random() * mengheikan.length)];
    
      const profile = `
    *≡═《𝗖𝗵𝗲𝗰𝗸 𝗽𝗿𝗼𝗳𝗶𝗹𝗲 𝗳𝗼𝗿 @${bet.split('@')[0]}》═≡*
    *🤖 Bot Name: ${global.botname} · ${global.botversion}*
    
    *🧑‍🤝‍🧑 𝗡𝗮𝗺𝗲:* ${m.pushName}
    *⚡ 𝗖𝗵𝗮𝗿𝗮𝗰𝘁𝗲𝗿𝗶𝘀𝘁𝗶𝗰:* ${sipat}
    *🎨 𝗛𝗼𝗯𝗯𝘆:* ${biho}
    *💖 𝗦𝗶𝗺𝗽𝗹𝗲𝗻𝗲𝘀𝘀 (Simp):* ${bhucin}%
    *💥 𝗚𝗿𝗲𝗮𝘁𝗻𝗲𝘀𝘀:* ${senga}%
    *🌟 𝗛𝗮𝗻𝗱𝘀𝗼𝗺𝗲:* ${chakep}
    *💬 𝗖𝗵𝗮𝗿𝗮𝗰𝘁𝗲𝗿:* ${watak}
    *🌱 𝗚𝗼𝗼𝗱 𝗠𝗼𝗿𝗮𝗹𝘀:* ${baik}%
    *😈 𝗕𝗮𝗱 𝗠𝗼𝗿𝗮𝗹𝘀:* ${burug}%
    *🧠 𝗜𝗻𝘁𝗲𝗹𝗹𝗶𝗴𝗲𝗻𝗰𝗲:* ${cerdas}%
    *🔥 𝗖𝗼𝘂𝗿𝗮𝗴𝗲:* ${berani}%
    *😱 𝗔𝗳𝗿𝗮𝗶𝗱:* ${takut}%
    
    *≡═《𝗖𝗵𝗲𝗰𝗸 𝗽𝗿𝗼𝗽𝗲𝗿𝘁𝗶𝗲𝘀》═≡*
    `;
    
    const imageUrl = 'https://i.ibb.co/xz5JwB6/Xlicon-Pic.jpg';
    await XliconBotInc.sendMessage(m.chat, {
      image: { url: imageUrl }, // Directly use the URL for the image
      caption: profile, // Custom message with check result and mentioned user
      mentions: [bet] // Mentions the mentioned user
    });
    }
    
  }
}

module.exports = { commands, handler };
