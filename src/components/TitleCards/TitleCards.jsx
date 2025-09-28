import React, {  use, useEffect, useRef, useState } from 'react'
import './TitleCards.css'
import cards_data from '../../assets/cards/Cards_data'
import { Link } from 'react-router-dom';

const TitleCards = ({title, category}) => {

  const [apiData, setApiData] = useState([]);
  const cardsRef = useRef();

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmNTVlNjAzNWE5NTYyYzlhY2RmM2FlMzZmNWIyMTY3OSIsIm5iZiI6MTc1ODk3MzU4Ny4zMDQ5OTk4LCJzdWIiOiI2OGQ3Y2U5MzMyYWM5NDE0YzZjNzU5NzAiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.xHFx1O6YT4w5aRcYNZuAVFUXnr_93Cke2R09iNkWQfo'
  }
};



const handleWheel = (event) =>{
  event.preventDefault();
  cardsRef.current.scrollLeft += event.deltaY;
}

useEffect(()=>{

  fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results))
  .catch(err => console.error(err));

  cardsRef.current.addEventListener('wheel' ,handleWheel)
},[])

  return (
    <div className='titlecards'>
        <h2>{title?title: "Popular on Netflix"}</h2>
        <div className="card-list" ref={cardsRef}>
          {apiData.map((card, index) => {
            return <Link to={`/player/${card.id}`} className='card' key={index}>
              <img src={`https://image.tmdb.org/t/p/w500`+card.backdrop_path} alt="" />
              <p>{card.original_title}</p>
              </Link>
          })}
        </div>
    </div>
  )
}

export default TitleCards