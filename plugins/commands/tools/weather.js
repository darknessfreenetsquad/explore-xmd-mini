// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["weather"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon('What location?')
      await XliconStickWait()                
                  let wdata = await axios.get(
                      `https://api.openweathermap.org/data/2.5/weather?q=${text}&units=metric&appid=${process.env.OPENWEATHER_API_KEY || ''}&language=en`
                  );
                  let textw = "";
                  textw += `🌍 *Weather Report for ${text}*\n\n`;
                  textw += `🌤️ *Weather:* ${wdata.data.weather[0].main}\n`;
                  textw += `🌥️ *Description:* ${wdata.data.weather[0].description}\n`;
                  textw += `🌡️ *Avg Temp:* ${wdata.data.main.temp}°C\n`;
                  textw += `🤗 *Feels Like:* ${wdata.data.main.feels_like}°C\n`;
                  textw += `🌬️ *Pressure:* ${wdata.data.main.pressure} hPa\n`;
                  textw += `💧 *Humidity:* ${wdata.data.main.humidity}%\n`;
                  textw += `🍃 *Wind Speed:* ${wdata.data.wind.speed} m/s\n`;
                  textw += `🗺️ *Latitude:* ${wdata.data.coord.lat}\n`;
                  textw += `🗺️ *Longitude:* ${wdata.data.coord.lon}\n`;
                  textw += `🏳️ *Country:* ${wdata.data.sys.country}\n`;
                  
                 XliconBotInc.sendMessage(
                      m.chat, {
                          text: textw,
                      }, {
                          quoted: m,
                      }
                 )
                 }
                 
  }
}

module.exports = { commands, handler };
