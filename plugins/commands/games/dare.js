// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["dare"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      // Set up image URL
      const imageUrl = 'https://i.ibb.co/305yt26/bf84f20635dedd5dde31e7e5b6983ae9.jpg';
    
    
      // Dare challenges array
      const dares = [
          "Eat 2 tablespoons of rice without side dishes.",
          "Call your crush and say 'I miss you.'",
          "Only reply with emojis for 24 hours.",
          "Shout *I love my crush* in public.",
          "Send your contact list screenshot.",
          "Act possessed in a funny way.",
          "Rename yourself to *I AM GOOFY* for 24 hours.",
          "Put a silly photo of yourself as your profile picture.",
          "Shout 'I am amazing!' in a voice note.",
          "Send a message to your ex saying you miss them.",
          "Text your last contact with just 'Hey!' repeatedly.",
          "Do 20 jumping jacks and record yourself.",
          "Text a random person and confess a fake secret.",
          "Talk in an accent for the next hour.",
          "Post a cringy photo on social media.",
          "Let the person next to you text anyone from your phone.",
          "Draw a funny mustache on your face and take a selfie.",
          "Say the alphabet backward.",
          "Walk outside and wave at strangers.",
          "Talk like a baby for the next 10 minutes.",
          "Share a funny meme with the last person you texted.",
          "Dance without music for 1 minute.",
          "Let someone else write your next social media post.",
          "Wear socks on your hands for the next 5 minutes.",
          "Pretend to be a chicken for 30 seconds.",
          "Take a silly selfie and post it online.",
          "Read the last text you sent out loud.",
          "Text your parents and say you got engaged.",
          "Eat a spoonful of something spicy.",
          "Imitate a famous celebrity for a minute.",
          "Text your crush with a heart emoji.",
          "Try to lick your elbow.",
          "Do 10 push-ups on video.",
          "Do your best animal impression.",
          "Spin around 10 times and walk in a straight line.",
          "Text a friend and say you're moving abroad.",
          "Act like your favorite character for 5 minutes.",
          "Talk with your tongue sticking out.",
          "Message a random number and say 'Happy Birthday!'",
          "Recite a poem about the nearest object.",
          "Pretend you’re a robot for the next 5 minutes.",
          "Stand on one leg for 30 seconds.",
          "Text a friend and ask for the weirdest selfie.",
          "Sing a nursery rhyme with dramatic flair.",
          "Write 'I am the best' on your forehead with marker.",
          "Act like you’re a waiter and take everyone’s order.",
          "Send a voice note saying you’re a superhero.",
          "Pretend you’re on a cooking show and describe your dinner.",
          "Text a random person 'Did you call me?'"
      ];
    
      // Randomly select a dare challenge
      const selectedDare = dares[Math.floor(Math.random() * dares.length)];
    
      // Send the dare message
      const dareMessage = `🔥 *Dare* Challenge 🔥\n\n${selectedDare}`;
    
      await XliconBotInc.sendMessage(m.chat, {
          image: { url: imageUrl },
          caption: dareMessage,
          footer: global.footer,
          quoted: m
      });
    }
    
  }
}

module.exports = { commands, handler };
