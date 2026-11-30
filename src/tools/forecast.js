
const request = require("request")


const forecast = (latitude, longitude, callback) => {
      const url = "https://api.weatherapi.com/v1/current.json?key=a7862f7c1a514794bf0164842262110&q=" +latitude + "," + longitude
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
