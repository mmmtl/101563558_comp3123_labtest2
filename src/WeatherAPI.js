import './App.css'
import {useState, useEffect} from 'react'

export default function WeatherAPI() {
    const apiKey = process.env.REACT_APP_API_KEY

    const [city, setCity] = useState("")
    const [results, setResults] = useState(null)
    const [flag, setFlag] = useState("")

    function onSubmit(e){
        e.preventDefault()
        setFlag(city)
    }

    useEffect(() => {
        if (flag === "") {
            console.log("No city entered")
            return
        }

        const getWeather = async () => {
            try{
                const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`)
                const data = await response.json()
                setResults(data)
                setCity("")
            }
            catch (e){
                console.error(`There was an error fetching data: ${e}`)
                setCity("")
            }
        }
        getWeather()
    }, [flag])

    return (
        <div> 
            <form className="weatherForm" onSubmit={onSubmit}>
            <input type="text" placeholder="Enter city" onChange={(e) => setCity(e.target.value)} value={city} />
            <button>Search</button>
            </form> 
            {/* <DisplayWeather results={results} /> */}
        </div>
    );
}

