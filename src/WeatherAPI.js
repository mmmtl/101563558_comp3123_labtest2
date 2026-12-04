import './App.css'
import {useState, useEffect} from 'react'
import DisplayWeather from './DisplayWeather'

export default function WeatherAPI() {
    const apiKey = process.env.REACT_APP_API_KEY

    const [city, setCity] = useState("")
    const [results, setResults] = useState(null)
    const [querySaved, setQuerySaved] = useState("")

    function onSubmit(e){
        e.preventDefault()
        setQuerySaved(city.trim())
    }

    useEffect(() => {
        if (querySaved === "") {
            return
        }

        const getWeather = async () => {
            try{
                const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${querySaved}&appid=${apiKey}`)
                const data = await response.json()
                setResults(data)
            }
            catch (e){
                console.error(`There was an error fetching data: ${e}`)
            }
            finally{
                setQuerySaved("")
                setCity("")
            }
        }
        getWeather()
    }, [querySaved])

    return (
        <div> 
            <form className="weatherForm" onSubmit={onSubmit}>
            <input type="text" placeholder="Enter city" onChange={(e) => setCity(e.target.value)} value={city} />
            <button>Search</button>
            </form>

            <DisplayWeather city={querySaved} results={results} />
        </div>
    );
}

