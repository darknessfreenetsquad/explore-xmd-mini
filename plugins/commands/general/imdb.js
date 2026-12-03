// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["imdb"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    if (!text) return replygcxlicon(`_Name a Series or movie`)
    await XliconStickWait()
                let fids = await axios.get(`http://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY || ''}&t=${text}&plot=full`)
                let imdbt = ""
                console.log(fids.data)
                imdbt += "⚍⚎⚎⚎⚎⚎⚎⚎⚎⚎⚎⚎⚎⚎⚎⚍\n" + " ``` IMDB SEARCH```\n" + "⚎⚎⚎⚎⚎⚎⚎⚎⚎⚎⚎⚎⚎⚎⚎⚎\n"
                imdbt += "🎬Title      : " + fids.data.Title + "\n"
                imdbt += "📅Year       : " + fids.data.Year + "\n"
                imdbt += "⭐Rated      : " + fids.data.Rated + "\n"
                imdbt += "📆Released   : " + fids.data.Released + "\n"
                imdbt += "⏳Runtime    : " + fids.data.Runtime + "\n"
                imdbt += "🌀Genre      : " + fids.data.Genre + "\n"
                imdbt += "👨🏻‍💻Director   : " + fids.data.Director + "\n"
                imdbt += "✍Writer     : " + fids.data.Writer + "\n"
                imdbt += "👨Actors     : " + fids.data.Actors + "\n"
                imdbt += "📃Plot       : " + fids.data.Plot + "\n"
                imdbt += "🌐Language   : " + fids.data.Language + "\n"
                imdbt += "🌍Country    : " + fids.data.Country + "\n"
                imdbt += "🎖️Awards     : " + fids.data.Awards + "\n"
                imdbt += "📦BoxOffice  : " + fids.data.BoxOffice + "\n"
                imdbt += "🏙️Production : " + fids.data.Production + "\n"
                imdbt += "🌟imdbRating : " + fids.data.imdbRating + "\n"
                imdbt += "✅imdbVotes  : " + fids.data.imdbVotes + ""
               XliconBotInc.sendMessage(m.chat, {
                    image: {
                        url: fids.data.Poster,
                    },
                    caption: imdbt,
                }, {
                    quoted: m,
                })
                
  }
}

module.exports = { commands, handler };
