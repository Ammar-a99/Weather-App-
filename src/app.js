const path = require("path")
require("dotenv").config({ path: path.join(__dirname, "../.env") })

const { log, error } = require("console")
const express = require("express")
const app = express()
const port = process.env.PORT || 3000
const { title } = require("process")
const x = path.join(__dirname, '../public')
const request = require("request")

app.use(express.static(x))


// hbs
app.set('view engine', 'hbs')

const viewsDirectory =path.join(__dirname , "../temp1/views")
app.set("views" , viewsDirectory)

//////////////////////////////////////////////////////////////////////////////

const hbs = require('hbs')
const partialsPath = path.join(__dirname , "../temp1/partials")

hbs.registerPartials(partialsPath)


app.get('/', (req, res) => {
      res.render('index', {
            title: "Weather App 🌤️ "
      })
})

/////////////////////////////////////////////////////////////////////////////////////////

const forecast = require ("./tools/forecast")
const geocode = require ("./tools/geocode")

app.get("/weather",(req,res)=>{
      if (!req.query.country){
            return res.send({
                   error:"Please enter a country name."
            })
      }
      geocode(req.query.country,(error,data)=>{
            if (error){
                  return res.send({ error })
            }
            if (!data) {
                  return res.send({ error: "Unable to find that country. Check the spelling and try again." })
            }
            forecast(data.latitude,data.longitude,(error,forecastData)=>{
                  if (error){
                        return res.send({ error })
                  }
                  res.send({
                        country: data.country,
                        longitude: data.longitude,
                        latitude: data.latitude,
                        temperature: forecastData.temperature,
                        weather: forecastData.weather
                  })
            })
      })
})

/////////////////////////////////////////////////////////////////////////////////////////

app.get('/{*splat}',(req,res)=>{
      res.send("404 page not found")
})

/////////////////////////////////////////////////////////////////////////////////////////

app.listen(port, () => {
      console.log(" app listening on port 3000 ");
})
