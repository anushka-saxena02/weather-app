import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {
  let[city,setCity]=useState('')
  let[wdetails,setWdetails]=useState()
  let getdata=(event)=>{
    fetch (`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=b3007c7b97a91093c5bec2ac426b7c28&units=metric`)
    .then((res)=>res.json())
    .then((finalRes)=>{
    if(finalRes.cod=="404"){
      setWdetails(undefined)
    }else{
      setWdetails(finalRes)

    }
    })
        setCity('')
    event.preventDefault()
  }
  
  return (
    <div className="App">
    <div className='weatherbox'>
      <h1>Current Weather App</h1>
      <form onSubmit={getdata}>
        <input type='text' value={city} onChange={(e)=>setCity(e.target.value)} placeholder='Enter your city name'/>
        <button>Submit</button>
      </form >
      <div className='weathercheck'>
        <div className='weathermap'>
          {wdetails!==undefined
          ?
          <>
        <h3>{wdetails.name}</h3>
        <h2>{Math.round(wdetails.main.temp)}°C</h2>
        <img src={`https://openweathermap.org/img/wn/${wdetails.weather[0].icon}.png`} alt='Weather icon' />
         <p>{wdetails.weather[0].description}</p>
       </>
              :
       "No Data found"
          }
      </div>
      </div>
    </div>
    </div>
  );
}

export default App;
