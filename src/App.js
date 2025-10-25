import React, { useEffect, useState } from 'react';
import './App.css';
import Prayear from './prayear.jsx'
import axios from 'axios'
function App() {
  const [ pord, setpord] = useState([])
  const [ tDte, settDte] = useState()
  const [ error, seterror] = useState()
  const [ city, setcity] = useState('القاهرة')
  useEffect(() => {
    const fethData = async () => {
      try {
        const res = await axios.get(`https://api.aladhan.com/v1/timingsByCity?city=${city}&country=Egypt`)
        setpord(res.data.data.timings)
        settDte(res.data.data.date.gregorian.date)
        // console.log(res.data)
        // console.log(res.data.data.timings)
      }
      catch(error){
        seterror("no data")
      }
    }
    fethData()
  },[city])
  if(error) return(
    seterror()
  )
  if(!tDte) return  settDte('00:00:00')
  const Cities = [
  { name: "القاهرة", value: "Cairo" },
  { name: "الإسكندرية", value: "Alexandria" },
  { name: "الجيزة", value: "Giza" },
  { name: "المنصورة", value: "Mansoura" },
  { name: "أسوان", value: "Aswan" },
  { name: "الأقصر", value: "Luxor" }
];
const formatTimes = (time) => {
  if (!time) {
    return "00:00";
  }

  let [hours, minutes] = time.split(":").map(Number);
  const period = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  return `${hours < 10 ?  "0" + hours: hours}:${minutes < 10 ? "0" + minutes: minutes} ${period}`;
};

  return (
    <section>
      <div className='contianer'>
        <div>
          <div>
            <h1>
              المدينة
            </h1>
            <select onChange={(e)=>setcity(e.target.value)} >
              {Cities.map((city,index) => (
                <option key={index} value={city.value}>{city.name}</option>
              ))}
            </select>
          </div>
          <div>
            <h1>
              التاريخ
            </h1>
            <p>
              {tDte}
            </p>
          </div>
        </div>
        <div>
          <Prayear name='الفجر' time={formatTimes(pord.Fajr)} />
          <Prayear name='الظهر' time={formatTimes(pord.Dhuhr)} />
          <Prayear name='العصر' time={formatTimes(pord.Asr)} />
          <Prayear name='المغرب' time={formatTimes(pord.Maghrib)} />
          <Prayear name='العشاء' time={formatTimes(pord.Isha)} />
        </div>
      </div>
    </section>
  );
}

export default App;