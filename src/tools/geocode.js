
const request = require("request")
const geocode = (country, callback) => {
      const accessToken = process.env.MAPBOX_ACCESS_TOKEN
      if (!accessToken) {
            return callback("Mapbox is not configured. Set MAPBOX_ACCESS_TOKEN and restart the app.", undefined)
      }

      const geocodeURL = "https://api.mapbox.com/geocoding/v5/mapbox.places/" +
            encodeURIComponent(country) +
            ".json?types=country&access_token=" + encodeURIComponent(accessToken)

      request({ url: geocodeURL, json: true }, (error, response) => {
            if (error) {
                   return callback("Unable to connect to the location service.", undefined)
            }
            if (!response || !response.body) {
                  return callback("The location service returned an invalid response.", undefined)
            }
            if (response.statusCode < 200 || response.statusCode >= 300) {
                  return callback(response.body.message || "The location service request failed.", undefined)
            }
            if (response.body.message) {
                  callback(response.body.message, undefined)
            } else if (!Array.isArray(response.body.features) || response.body.features.length === 0) {
                  callback("Unable to find that country. Check the spelling and try again.", undefined)
            } else {
                  callback(undefined, {
                        country: response.body.features[0].text,
                        longitude: response.body.features[0].center[0],
                        latitude: response.body.features[0].center[1]
                  })

            }

      })
}
module.exports = geocode
