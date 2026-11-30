let form = document.getElementById('form1')
const errorF = document.getElementById('error')
const locationF = document.getElementById('location')
const forecastF = document.getElementById('forecast')
const longitudeF = document.getElementById('longitude')
const latitudeF = document.getElementById('latitude')
const temperatureF = document.getElementById('temperature')

form.addEventListener('submit',(e)=>{
    e.preventDefault()
    weatherFun()
    form.reset()
})

// async --> function return promise
let weatherFun = async() =>{
     try{
        const country = document.getElementById('country').value.trim()

console.log("Country:", country)

const res = await fetch(
    'http://localhost:3000/weather?country='+country
)

const data = await res.json()

console.log("Response:", data)
        if(data.error){
            errorF.innerText = data.error
            locationF.innerText = ''
            forecastF.innerText = ''
            longitudeF.innerText = ''
            latitudeF.innerText = ''
            temperatureF.innerText = ''
        }
        else {
            locationF.innerText = data.country
            forecastF.innerText = data.weather
            longitudeF.innerText = data.longitude
            latitudeF.innerText = data.latitude
            temperatureF.innerText = `${data.temperature} °C`
            errorF.innerText = ''

        }
    }
    catch(e){
        console.log(e)
    }
}
