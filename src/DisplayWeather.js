export default function DisplayWeather(props){

    const results = props.results

    if (!results) return null
    const iconCode = results.weather[0]
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode.icon}@2x.png`

    return (
        <>
            {results && (
                <div>
                    <h1>{results.name}, {results.sys.country}</h1>
                    <img src={iconUrl}/>

                    <h2>Coordinates:</h2>
                    <p>Longitude: {results.coord.lon}</p>
                    <p>Latitude: {results.coord.lat}</p>
                    
                    <h2>Temperature:</h2>
                    <p>Celsius: {(results.main.temp - 273.15).toFixed(1)}C</p>
                    <p>Fahrenheit: {((results.main.temp - 273.15) * 9/5 + 32).toFixed(1)} F</p>

                    <h2>Weather condition:</h2>
                    <p>Description: {results.weather[0].main}, {results.weather[0].description}</p>
                    <p>Fahrenheit: {((results.main.temp - 273.15) * 9/5 + 32).toFixed(1)} F</p>
                </div>
            )}
        </>
    )
}