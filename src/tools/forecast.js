
const request = require("request")


const forecast = (latitude, longitude, callback) => {
      const apiKey = process.env.WEATHER_API_KEY
      if (!apiKey) {
            return callback("Weather service is not configured. Set WEATHER_API_KEY and restart the app.", undefined)
      }

      const url = "https://api.weatherapi.com/v1/current.json?key=" + encodeURIComponent(apiKey) +
            "&q=" + encodeURIComponent(latitude + "," + longitude)
      request({ url, json: true }, (error, response) => {

            if (error) {
                  return callback("Unable to connect to the weather service.", undefined)
            }
            else if (response.body.error)
                  callback(response.body.error.message, undefined)

            else {callback(undefined, {
                  temperature: response.body.current.temp_c,
                  weather: response.body.current.condition.text
            }
      )}

      })
}



module.exports = (forecast)
