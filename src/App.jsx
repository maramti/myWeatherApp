import { useState,useEffect } from 'react'
import './App.css'

function App() {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false)
  const[weatherData,setWeatherData] = useState(null); 
  const[city,setCity]=useState('London'); 
  const [searchInput, setSearchInput] = useState("");
  const[forecast,setForecast]=useState([]); //ici on met [] au lieu de null car on a un tableau de donnée et pas une seule valeur, react gère la variable forecast automatiquement on ne lui donne pas une valeur dans directement c'est à travers setForecast
  const API_KEY=process.env.REACT_APP_API_KEY;
  useEffect(()=>{fetchWeatherData(city) },[city]);
   const fetchWeatherData = async (cityName)=>{ //fonction fléchée asynchrone wrapped in variable fetchWeatherData
      try{
        setLoading(true)
        setError(null)
        const url =`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`;
        const response = await fetch(url) ; //The fetch() method takes one mandatory argument, the path to the resource you want to fetch. It returns a Promise that resolves to the Response to that request 
        console.log("la reponse est: ",response);
        const data=await response.json(); //json() convertit le body json de response (la réponse HTTP ) en objet JS dans la variable data
        setWeatherData(data); //setWeatherData est une variable qui contient une fonction fournie par React, setWeatherData permet au composant de recevoir de nouvelles données et de se re-render.Sans lui, React ne sait pas qu'il doit mettre l'ui à jour.
        console.log(" data est: ",data);
        const url_forecast=`https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${API_KEY}&units=metric`; //dans l'api de forecast, elle retourne une mise à jour chaque trois heures pendant 5 jours . ce qui signifie que on a 24/3 x 5 = 40 item d'une liste contenue dans la variable forecastResponse.json()
        const forecastResponse= await fetch(url_forecast);
        const forecastData= await forecastResponse.json();
        const dailyForecast = forecastData.list.filter((item, index) => index % 8 === 0 ); //on prend un item chaque jour sur 5j , et ce sera le premier item du jour 
        setForecast(dailyForecast);
        console.log("le data de forecast est: ",forecastData);
        console.log("le data de forecast par jour est: ",dailyForecast);
      }catch (error) {
        console.log(error);
        setError("Problème de serveur. Ressayer ultérieurement.")
        setForecast([]);
      } finally {
        setLoading(false)
    }
    };
  function handleSearch(e){
     e.preventDefault();
     setCity(searchInput); //quand on entre une ville dans le input, ca sera détecté par le onchange dans l'input et on passe une nouvelle valeur city ce qui déclenche le useEffect car dependencies=city qui appelle la fonction 
  }
   if (loading) return <div className="wrapper">En train de charger...</div>
  return(
    <div className='wrapper'>
      <form className='search-form' onSubmit={handleSearch}>
        <input type="text" className="search-input" id="city-input" value={searchInput} onChange={(e) => setSearchInput(e.target.value)} placeholder="entrer un nom de ville.."/>
        <button type="submit" className="search-button">Chercher</button>
      </form>
       {error && <p className="error">{error}</p>}
      {weatherData && weatherData.main && weatherData.weather && (
      <>
      <div className="header">
        <h1 className="city-name">{weatherData.name}</h1>
        <p className='temperature'>{Math.round(weatherData.main.temp)}°C</p>
        <p className='condition'>{weatherData.weather[0].main}</p>
      </div>
      <div className="weather-details">
        <div className='humidity'>
          <p>Humidity</p>
          <p className="data">{Math.round(weatherData.main.humidity)}%</p>
        </div>
        <div className='wind-speed'>
          <p>Wind Speed</p>
          <p className="data">{Math.round(weatherData.wind.speed)} mph</p>
        </div>
      </div>
    </>
       )}
       {forecast.length > 0 && (
        <>
      <div className="forecast-section">
       <p className="forecast-header">5 Day Forecast</p>
       <div className="forecast-content">
        {forecast.map((day,index)=>(
          <div key={index} className='day'>
            <p>{new Date(day.dt * 1000).toLocaleDateString("en-US", {weekday: "short",})}</p>
            <img src={`http://openweathermap.org/img/wn/${day.weather[0].icon}.png`} alt={day.weather[0].description}/>
            <p className="data">{Math.round(day.main.temp)} °C</p>
          </div>
        ))}
       </div>
      
      </div>
      </>
      )} 
    </div>
  )
 
} 

export default App
