import './App.css'
import {useState, useEffect} from 'react'

export default function WeatherAPI(props) {
    const apiKey = process.env.REACT_APP_API_KEY

    const [city, setCity] = useState("")
    const [results, setResults] = useState(null)    

    return (
        <div> 
            <form className="weatherForm" onSubmit={onSubmit}>
            <input type="text" placeholder="Enter city" onChange={(e) => setCity(e.target.value)} value={city} />
            <button>Search</button>
            </form> 
        </div>
    );
}

